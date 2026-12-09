/**
 * Index de contenu de la recherche interne.
 *
 * Ce module ne duplique aucun texte : il parcourt les sources de données déjà
 * présentes dans le site (prestations, adhésion, pages de la Fondation,
 * banques, actualités) et en construit :
 *   - une entrée par sous-rubrique de prestation  → services/<page>.html#subrubrique-N
 *   - une entrée par document téléchargeable      → chemin du PDF
 *   - du texte de recherche supplémentaire pour les pages déjà présentes dans
 *     SEARCH_INDEX (sections d'adhésion, pages de la Fondation), afin de ne pas
 *     afficher deux fois la même page dans les résultats.
 *
 * Il est chargé à la demande (import dynamique depuis searchEngine.js) pour ne
 * pas alourdir le chargement initial des pages.
 */
import { banquesLogementConsommation, banquesLogementImmobilier } from '@/data/banquesLogement';
import { siteData } from '@/data/siteData';
import { ADHESION_SECTIONS } from '@/features/adhesion/adhesion.data';
import { fondationI18n } from '@/features/fondation/fondation.i18n';
import { governanceI18n } from '@/features/fondation/gouvernance/gouvernance.i18n';
import { organisationI18n } from '@/features/fondation/gouvernance/organisation.i18n';
import { histoireI18n } from '@/features/fondation/histoire/histoire.i18n';
import { ministerI18n } from '@/features/fondation/messages/minister.i18n';
import { presidentI18n } from '@/features/fondation/messages/president.i18n';
import { valuesI18n } from '@/features/fondation/valeurs/values.i18n';
import { serviceText, services } from '@/features/prestations/data/prestations.content';

const LANGS = ['fr', 'ar', 'zgh'];

/* Champs techniques : jamais du texte affiché. */
const SKIPPED_KEYS = new Set([
  'icon', 'heroIcon', 'logo', 'image', 'href', 'url', 'pdf', 'pdfs', 'path', 'preview',
  'navIndex', 'key', 'id', 'slug', 'page', 'type', 'category', 'mode', 'color', 'target',
  'className', 'style'
]);

/** Tout le texte d'une valeur (chaînes, tableaux, objets), sans les champs techniques. */
function collectText(value, out = []) {
  if (value === null || value === undefined) return out;
  if (typeof value === 'string') {
    if (value.trim()) out.push(value);
    return out;
  }
  if (typeof value === 'number') {
    out.push(String(value));
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((entry) => collectText(entry, out));
    return out;
  }
  if (typeof value === 'object') {
    Object.entries(value).forEach(([key, entry]) => {
      if (!SKIPPED_KEYS.has(key)) collectText(entry, out);
    });
  }
  return out;
}

const joinText = (parts) => parts.filter(Boolean).join(' ');

/** Contenu localisé d'une prestation, pour chaque langue (memoïsé). */
const serviceCache = new Map();
function serviceFor(key, lang) {
  const cacheKey = `${key}:${lang}`;
  if (!serviceCache.has(cacheKey)) serviceCache.set(cacheKey, serviceText(key, lang) || null);
  return serviceCache.get(cacheKey);
}

/** Contenu d'une sous-rubrique : « À propos » (index 0) ou section complémentaire. */
function subrubriqueContent(text, index) {
  if (!text) return null;
  if (index === 0) return text.centerMedical || null;
  const sections = text.extraSections || [];
  const match = sections.find((section) => section.navIndex === index);
  const fallback = match || sections[index - (text.chips?.length || 0) + sections.length] || null;
  if (fallback) return fallback;
  return text.amcDetail && index === 1 ? text.amcDetail : null;
}

/**
 * Une entrée par sous-rubrique de prestation.
 * Le texte de recherche réunit les trois langues (titres, badges, intros,
 * bénéficiaires, puces, noms de partenaires et de groupes).
 */
function prestationEntries(lang) {
  const entries = [];
  Object.keys(services).forEach((serviceKey) => {
    const href = services[serviceKey]?.href;
    if (!href) return;
    const localized = serviceFor(serviceKey, lang);
    const menu = localized?.menuItems || [];
    menu.forEach((item, index) => {
      const parts = [];
      const altLabels = [];
      LANGS.forEach((otherLang) => {
        const text = serviceFor(serviceKey, otherLang);
        const otherMenu = text?.menuItems || [];
        altLabels.push(otherMenu[index]?.label || '');
        parts.push(joinText(collectText(subrubriqueContent(text, index))));
        parts.push(text?.title || '');
      });
      entries.push({
        key: `prestation-${serviceKey}-${index}`,
        url: `${href}#subrubrique-${index + 1}`,
        icon: item.icon || 'fa-hand-holding-heart',
        label: item.label,
        altLabels: joinText(altLabels),
        summary: localized?.title || '',
        searchText: joinText([...altLabels, ...parts])
      });
    });
  });
  return entries;
}

/** Documents téléchargeables trouvés dans un contenu de prestation. */
function collectDocuments(value, found) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) {
    value.forEach((entry) => collectDocuments(entry, found));
    return;
  }
  const name = value.name || value.title || '';
  if (typeof value.pdf === 'string' && value.pdf) {
    found.set(value.pdf, { name, label: '' });
  }
  if (Array.isArray(value.pdfs)) {
    value.pdfs.forEach((doc) => {
      if (doc && typeof doc.pdf === 'string') found.set(doc.pdf, { name, label: doc.label || '' });
    });
  }
  Object.entries(value).forEach(([key, entry]) => {
    if (key !== 'pdfs') collectDocuments(entry, found);
  });
}

/** Une entrée par document téléchargeable (partenaires, banques, promoteurs, actualités). */
function documentEntries() {
  const found = new Map();
  Object.keys(services).forEach((serviceKey) => {
    LANGS.forEach((lang) => collectDocuments(serviceFor(serviceKey, lang), found));
  });
  [...banquesLogementImmobilier, ...banquesLogementConsommation].forEach((bank) => {
    if (bank.pdf) found.set(bank.pdf, { name: bank.name, label: '' });
  });
  (siteData.news || []).forEach((item) => {
    (item.attachments || []).forEach((attachment) => {
      if (attachment?.type !== 'pdf' || !attachment.path) return;
      const title = item.fr?.title || item.slug || '';
      found.set(attachment.path, { name: title, label: '' });
    });
  });

  return [...found.entries()].map(([path, { name, label }]) => ({
    key: `document-${path}`,
    url: path,
    icon: 'fa-file-pdf',
    label: joinText([name, label && `— ${label}`]) || path.split('/').pop(),
    kind: 'document',
    searchText: joinText([name, label, path.replace(/[/_-]+/g, ' ')])
  }));
}

/* Pages déjà listées dans SEARCH_INDEX : on enrichit leur texte, sans doublon. */
const FONDATION_SOURCES = {
  foundation: [fondationI18n],
  history: [histoireI18n],
  values: [valuesI18n],
  governance: [governanceI18n, organisationI18n],
  minister: [ministerI18n],
  president: [presidentI18n]
};

const ADHESION_KEYS = {
  'adherents-beneficiaires': 'adherents',
  'procedure-adhesion': 'procedure',
  cotisations: 'cotisations'
};

/** Texte de recherche supplémentaire, par clé de SEARCH_INDEX. */
function pageSearchText() {
  const text = {};
  Object.entries(FONDATION_SOURCES).forEach(([key, sources]) => {
    text[key] = joinText(sources.flatMap((source) => LANGS.map((lang) => joinText(collectText(source[lang])))));
  });
  ADHESION_SECTIONS.forEach((section) => {
    const key = ADHESION_KEYS[section.id];
    if (key) text[key] = joinText(collectText(section));
  });
  Object.keys(services).forEach((serviceKey) => {
    const key = serviceKey === 'formation' ? 'scolarisation' : serviceKey;
    text[key] = joinText(LANGS.map((lang) => joinText(collectText(serviceFor(serviceKey, lang)))));
  });
  return text;
}

let cachedPageText = null;

/** Texte supplémentaire des pages de SEARCH_INDEX (calculé une seule fois). */
export function getPageSearchText() {
  if (!cachedPageText) cachedPageText = pageSearchText();
  return cachedPageText;
}

const cachedEntries = new Map();

/** Entrées supplémentaires de la recherche pour une langue (calculées une seule fois). */
export function getContentEntries(lang = 'fr') {
  if (!cachedEntries.has(lang)) {
    cachedEntries.set(lang, [...prestationEntries(lang), ...documentEntries()]);
  }
  return cachedEntries.get(lang);
}
