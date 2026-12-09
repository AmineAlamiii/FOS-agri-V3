#!/usr/bin/env node
/**
 * Extraction du texte des PDF du site pour la recherche interne.
 *
 * Le site n'a pas de serveur : le texte des PDF est donc extrait à l'avance,
 * sur la machine du développeur, et enregistré dans src/data/pdfText.json
 * (chargé à la demande par la recherche).
 *
 *   - PDF avec du texte : pdftotext (poppler).
 *   - Pages scannées (sans texte) : OCR tesseract, français + arabe.
 *
 * Outils requis (macOS) :  brew install poppler tesseract tesseract-lang
 * Lancement :               node scripts/search/extract-pdf-text.mjs
 *
 * Les PDF déjà traités et inchangés (même empreinte) sont réutilisés : relancer
 * le script après l'ajout de nouveaux PDF ne traite que les nouveaux.
 */
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir, cpus } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const ASSETS_DIR = path.join(PUBLIC_DIR, 'assets');
const OUTPUT = path.join(ROOT, 'src/data/pdfText.json');
// Position des mots reconnus par OCR (pages scannées), un fichier par PDF,
// chargé seulement par la visionneuse pour surligner le mot recherché.
const BOXES_DIR = path.join(PUBLIC_DIR, 'search-boxes');
const BOX_SCALE = 10000; // coordonnées en dix-millièmes de la page
const OCR_LANGS = 'fra+ara';
const MIN_PAGE_CHARS = 40; // en dessous : page considérée comme scannée → OCR
const MAX_PAGE_CHARS = 6000; // limite par page, pour garder un index léger
const EXTRACTOR_VERSION = 4; // à incrémenter si la méthode change (tout est réextrait)
const MIN_QUALITY = 0.8; // part de « vrais mots » sous laquelle la couche texte est jugée illisible
const CONCURRENCY = Math.max(1, Math.min(4, cpus().length - 1));

async function listPdfs(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await listPdfs(full));
    else if (/\.pdf$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const clean = (text) => (text || '')
  .normalize('NFKC') // formes de présentation arabes, ligatures → caractères standard
  .replace(/[\u0000-\u0008\u000B-\u001F]/g, ' ')
  .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '') // marques de sens d'écriture (OCR)
  .replace(/\u0640/g, '') // tatweel (lettres arabes étirées : دلـيـل → دليل)
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, MAX_PAGE_CHARS);

/** Part des mots plausibles (français, arabe, nombres) : détecte les couches texte illisibles. */
function quality(text) {
  const tokens = text.split(/\s+/).map((token) => token.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')).filter(Boolean);
  if (!tokens.length) return 0;
  const plausible = tokens.filter((token) => /^(\p{Lu}?[\p{Ll}'’-]+|[\p{Lu}'’-]+|[\d.,/:-]+|[\u0600-\u06FF]+)$/u.test(token));
  return plausible.length / tokens.length;
}

async function pageCount(file) {
  const { stdout } = await run('pdfinfo', [file]);
  return Number(/^Pages:\s+(\d+)/m.exec(stdout)?.[1] || 0);
}

async function textLayer(file, page) {
  try {
    const { stdout } = await run('pdftotext', ['-q', '-f', String(page), '-l', String(page), '-layout', file, '-'], { maxBuffer: 32 * 1024 * 1024 });
    return clean(stdout);
  } catch {
    return '';
  }
}

/** Mots de la sortie TSV de tesseract : [texte, x, y, largeur, hauteur] en fractions de page. */
function parseTsvWords(tsv) {
  const rows = tsv.split('\n').map((line) => line.split('\t'));
  const pageRow = rows.find((row) => row[0] === '1');
  const width = Number(pageRow?.[8]) || 1;
  const height = Number(pageRow?.[9]) || 1;
  return rows
    .filter((row) => row[0] === '5' && row[11] && row[11].trim() && Number(row[10]) >= 0)
    .map((row) => {
      const [left, top, w, h] = row.slice(6, 10).map(Number);
      return [
        clean(row[11]),
        Math.round((left / width) * BOX_SCALE),
        Math.round((top / height) * BOX_SCALE),
        Math.round((w / width) * BOX_SCALE),
        Math.round((h / height) * BOX_SCALE)
      ];
    })
    .filter((word) => word[0]);
}

async function ocrPage(file, page, workDir) {
  const prefix = path.join(workDir, `p${page}`);
  try {
    await run('pdftoppm', ['-q', '-f', String(page), '-l', String(page), '-r', '200', '-gray', '-png', '-singlefile', file, prefix]);
    // Une seule passe OCR : texte (.txt) + position des mots (.tsv).
    await run('tesseract', [`${prefix}.png`, prefix, '-l', OCR_LANGS, '--psm', '3', 'txt', 'tsv'], { maxBuffer: 32 * 1024 * 1024 });
    const text = clean(await readFile(`${prefix}.txt`, 'utf8'));
    const words = parseTsvWords(await readFile(`${prefix}.tsv`, 'utf8'));
    return { text, words };
  } catch {
    return { text: '', words: [] };
  }
}

async function extract(file) {
  const workDir = await mkdtemp(path.join(tmpdir(), 'fos-pdf-'));
  try {
    const pages = [];
    const boxes = {};
    let ocr = 0;
    const total = await pageCount(file);
    for (let page = 1; page <= total; page += 1) {
      let text = await textLayer(file, page);
      if (text.replace(/\s/g, '').length < MIN_PAGE_CHARS || quality(text) < MIN_QUALITY) {
        const { text: scanned, words } = await ocrPage(file, page, workDir);
        const better = text.replace(/\s/g, '').length < MIN_PAGE_CHARS
          ? scanned.length > text.length
          : quality(scanned) > quality(text);
        if (better) {
          text = scanned;
          boxes[page] = words;
          ocr += 1;
        }
      }
      pages.push(text);
    }
    return { pages, boxes, ocr };
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}

async function main() {
  const previous = existsSync(OUTPUT) ? JSON.parse(await readFile(OUTPUT, 'utf8')) : { files: {} };
  const files = (await listPdfs(ASSETS_DIR)).sort();
  const result = {};
  let done = 0;
  let reused = 0;
  let ocrPages = 0;
  const keptBoxes = new Set();

  const queue = [...files];
  const worker = async () => {
    while (queue.length) {
      const file = queue.shift();
      const key = path.relative(PUBLIC_DIR, file).split(path.sep).join('/');
      const hash = createHash('sha1').update(await readFile(file)).digest('hex').slice(0, 16);
      const cached = previous.files?.[key];
      const boxFile = path.join(BOXES_DIR, `${key}.json`);
      const boxesReady = !cached?.ocr?.length || existsSync(boxFile);
      if (cached && cached.hash === hash && previous.version === EXTRACTOR_VERSION && boxesReady) {
        result[key] = { ...cached, pages: cached.pages.map(clean) };
        reused += 1;
      } else {
        const { pages, boxes, ocr } = await extract(file);
        const ocrList = Object.keys(boxes).map(Number);
        result[key] = { hash, pages, ...(ocrList.length ? { ocr: ocrList } : {}) };
        if (ocrList.length) {
          await mkdir(path.dirname(boxFile), { recursive: true });
          await writeFile(boxFile, JSON.stringify({ version: 1, scale: BOX_SCALE, pages: boxes }));
        }
        ocrPages += ocr;
      }
      if (result[key].ocr?.length) keptBoxes.add(boxFile);
      done += 1;
      process.stdout.write(`\r${done}/${files.length} PDF (${reused} réutilisés, ${ocrPages} pages OCR)   `);
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  // Fichiers de positions devenus inutiles (PDF supprimé ou sans OCR) : supprimés.
  const removeStale = async (dir) => {
    if (!existsSync(dir)) return;
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await removeStale(full);
      else if (!keptBoxes.has(full)) await rm(full);
    }
  };
  await removeStale(BOXES_DIR);

  const sorted = Object.fromEntries(Object.keys(result).sort().map((key) => [key, result[key]]));
  await writeFile(OUTPUT, `${JSON.stringify({ version: EXTRACTOR_VERSION, files: sorted })}\n`);
  const size = (Buffer.byteLength(JSON.stringify(sorted)) / 1024).toFixed(0);
  process.stdout.write(`\nÉcrit : ${path.relative(ROOT, OUTPUT)} (${size} Ko)\n`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
