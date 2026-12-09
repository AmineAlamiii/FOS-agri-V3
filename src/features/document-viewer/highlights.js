import { normalize } from '@/lib/text';

/**
 * Zones à surligner dans un PDF, en fractions de la page (0 → 1), pour être
 * placées par-dessus l'image de la page quelle que soit sa taille d'affichage.
 */

/** Mots recherchés : la phrase entière, puis chaque mot d'au moins 2 caractères. */
export function searchNeedles(query) {
  const phrase = normalize(query).trim().replace(/\s+/g, ' ');
  if (!phrase) return [];
  const words = phrase.split(' ').filter((word) => word.length >= 2);
  return [...new Set([phrase, ...words])].sort((a, b) => b.length - a.length);
}

/** Pages scannées : mots repérés par OCR ([texte, x, y, l, h] en 1/scale de la page). */
export function boxHighlights(words, scale, needles) {
  const out = [];
  (words || []).forEach(([text, x, y, w, h]) => {
    const value = normalize(text);
    // Un mot OCR est isolé : on compare aux mots recherchés (pas à la phrase entière).
    if (!needles.some((needle) => !needle.includes(' ') && value.includes(needle))) return;
    out.push({ x: x / scale, y: y / scale, w: w / scale, h: h / scale });
  });
  return out;
}

/** Toutes les positions de `needle` dans `value` (sans chevauchement). */
function positions(value, needle) {
  const found = [];
  let from = 0;
  while (needle && from <= value.length) {
    const at = value.indexOf(needle, from);
    if (at === -1) break;
    found.push(at);
    from = at + needle.length;
  }
  return found;
}

/**
 * Pages avec du texte : morceaux de texte de pdf.js (getTextContent) placés
 * avec la matrice de la page. La position du mot dans un morceau est estimée
 * au prorata des caractères (suffisant pour un surlignage).
 */
export function textHighlights(items, viewport, transformFn, needles) {
  const out = [];
  const { width: pageWidth, height: pageHeight } = viewport;
  items.forEach((item) => {
    if (!item.str || !item.str.trim()) return;
    const value = normalize(item.str);
    const needle = needles.find((candidate) => value.includes(candidate));
    if (!needle) return;
    const tx = transformFn(viewport.transform, item.transform);
    const fontHeight = Math.hypot(tx[2], tx[3]) || item.height || 10;
    const left = tx[4];
    const width = (item.width || 0) * viewport.scale;
    const length = value.length || 1;
    positions(value, needle).forEach((at) => {
      const start = item.dir === 'rtl' ? 1 - (at + needle.length) / length : at / length;
      out.push({
        x: (left + width * start) / pageWidth,
        y: (tx[5] - fontHeight) / pageHeight,
        w: Math.max((width * needle.length) / length, 4) / pageWidth,
        h: (fontHeight * 1.25) / pageHeight
      });
    });
  });
  return out;
}
