import { siteData } from '@/data/siteData';
import { normalize } from '@/lib/text';
import { SEARCH_INDEX, SEARCH_KEYWORDS } from './searchIndex';

const localizedNews = (item, lang) => item?.[lang] || item?.fr || item?.ar || item?.zgh || {};

/** Nombre maximum de résultats dans la fenêtre de recherche rapide. */
export const QUICK_SEARCH_LIMIT = 12;

/** Une entrée de recherche par actualité (toutes langues indexées). */
export function getNewsSearchEntries(lang) {
  const items = Array.isArray(siteData.news) ? siteData.news : [];
  return items.map((item, index) => {
    const content = localizedNews(item, lang);
    const slug = item.slug || `actualite-${index + 1}`;
    return {
      key: `news-${slug}`,
      url: `actualite.html?article=${encodeURIComponent(slug)}`,
      icon: 'fa-newspaper',
      label: content.title || slug,
      summary: content.excerpt || content.detail || '',
      searchText: [
        slug,
        item.date || '',
        ...[item.fr, item.ar, item.zgh].filter(Boolean).flatMap((entry) => [entry.title || '', entry.excerpt || '', entry.detail || ''])
      ].join(' ')
    };
  });
}

/* Index de contenu (prestations, documents, pages) : chargé à la demande. */
let contentModule = null;
let contentPromise = null;

/** Charge l'index de contenu (import dynamique, une seule fois). */
export function loadContentIndex() {
  if (contentModule) return Promise.resolve(contentModule);
  if (!contentPromise) {
    contentPromise = import('./contentIndex')
      .then((module) => {
        contentModule = module;
        return module;
      })
      .catch(() => null);
  }
  return contentPromise;
}

/** Entrées supplémentaires déjà chargées (tableau vide tant que le chargement n'est pas fini). */
export function getLoadedContentEntries(lang) {
  return contentModule ? contentModule.getContentEntries(lang) : [];
}

/** Texte de recherche supplémentaire des pages de SEARCH_INDEX. */
export function getLoadedPageSearchText() {
  return contentModule ? contentModule.getPageSearchText() : {};
}

/** Mots de la requête : normalisés, d'au moins 2 caractères. */
export function queryWords(query) {
  return normalize(query).trim().split(/\s+/).filter((word) => word.length >= 2);
}

/**
 * Résultats d'une recherche : une entrée est retenue si TOUS les mots de la
 * requête figurent dans son texte normalisé (libellé, mots-clés, contenu).
 * Tri : correspondance dans le libellé, puis dans les mots-clés, puis le texte.
 */
export function searchEntries(query, entries, translate, keywords = SEARCH_KEYWORDS, pageText = {}) {
  const words = queryWords(query);
  if (!words.length) return [];
  return entries
    .map((entry) => {
      const label = entry.label || translate(entry.key) || entry.key;
      const labelText = normalize([label, entry.altLabels || '', entry.key, entry.url].join(' '));
      const keywordText = normalize(keywords[entry.key] || '');
      const bodyText = normalize([entry.searchText || '', pageText[entry.key] || ''].join(' '));
      const all = `${labelText} ${keywordText} ${bodyText}`;
      if (!words.every((word) => all.includes(word))) return null;
      const rank = words.every((word) => labelText.includes(word))
        ? 0
        : words.every((word) => `${labelText} ${keywordText}`.includes(word))
          ? 1
          : 2;
      return { entry, label, rank };
    })
    .filter(Boolean)
    .sort((a, b) => a.rank - b.rank);
}

/** Résultats de la recherche rapide (fenêtre de recherche du menu), limités. */
export function quickSearch(query, lang, translate, index = SEARCH_INDEX, extraEntries = []) {
  if (!normalize(query).trim()) return null;
  const entries = index.concat(getNewsSearchEntries(lang), extraEntries);
  return searchEntries(query, entries, translate, SEARCH_KEYWORDS, getLoadedPageSearchText()).slice(0, QUICK_SEARCH_LIMIT);
}
