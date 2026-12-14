import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { normalize } from '@/lib/text';

/** Paramètre d'adresse ajouté aux liens des résultats de recherche. */
export const SEARCH_HIGHLIGHT_PARAM = 'recherche';

const HIGHLIGHT_NAME = 'search-hit';
const STYLE_ID = 'search-hit-style';
const RETRY_DELAY = 150;
const MAX_TRIES = 20; // ~3 s : le contenu des pages est chargé à la demande.

/**
 * Adresse d'un résultat + mot recherché (avant l'ancre #…), pour que la page
 * d'arrivée défile jusqu'au texte. Les fichiers (PDF…) restent inchangés.
 */
export function withSearchHighlight(href, query) {
  const q = (query || '').trim();
  if (!q || /\.(pdf|xlsx?|docx?|png|jpe?g|zip)(\?|#|$)/i.test(href)) return href;
  const [beforeHash, hash = ''] = href.split('#');
  const separator = beforeHash.includes('?') ? '&' : '?';
  return `${beforeHash}${separator}${SEARCH_HIGHLIGHT_PARAM}=${encodeURIComponent(q)}${hash ? `#${hash}` : ''}`;
}

/** Texte normalisé (minuscules, sans accents) + position d'origine de chaque caractère. */
function normalizedWithMap(text) {
  let value = '';
  const map = [];
  for (let index = 0; index < text.length; index += 1) {
    const part = normalize(text[index]);
    for (let k = 0; k < part.length; k += 1) {
      value += part[k];
      map.push(index);
    }
  }
  return { value, map };
}

const HIDDEN_SELECTOR = '[hidden], [aria-hidden="true"], details:not([open])';

function isVisible(element) {
  if (!element || element.closest(`${HIDDEN_SELECTOR}, script, style, noscript, iframe`)) return false;
  return element.getClientRects().length > 0;
}

/** Premier passage contenant `needle` (déjà normalisé) dans `root`, visible ou caché. */
function findRange(root, needle, wantVisible) {
  if (!root || !needle) return null;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const { value, map } = normalizedWithMap(node.nodeValue || '');
    const at = value.indexOf(needle);
    const parent = node.parentElement;
    if (at === -1 || !parent || parent.closest('script, style, noscript')) continue;
    if (isVisible(parent) !== wantVisible) continue;
    const range = document.createRange();
    range.setStart(node, map[at]);
    range.setEnd(node, map[at + needle.length - 1] + 1);
    return range;
  }
  return null;
}

/** Ouvre l'accordéon, l'onglet ou le <details> qui cache `element`. Vrai si une action a eu lieu. */
function reveal(element) {
  const hidden = element?.closest(HIDDEN_SELECTOR);
  if (!hidden) return false;
  if (hidden.tagName === 'DETAILS') {
    hidden.open = true;
    return true;
  }
  const byId = hidden.id && document.querySelector(`[aria-controls="${CSS.escape(hidden.id)}"]`);
  const sibling = [...(hidden.parentElement?.children || [])].find((child) => child !== hidden && child.matches('button[aria-expanded="false"], [role="tab"][aria-selected="false"]'));
  const trigger = byId || sibling;
  if (!trigger || trigger.getAttribute('aria-expanded') === 'true') return false;
  trigger.click();
  return true;
}

/** Zones cherchées : l'ancre (#coordonnees, #subrubrique-2…) puis le contenu principal (jamais l'en-tête ni le pied de page). */
function searchRoots() {
  const hashId = decodeURIComponent(window.location.hash.slice(1));
  return [hashId && document.getElementById(hashId), document.querySelector('main')].filter(Boolean);
}

/**
 * Recherche : la phrase entière, sinon chaque mot (le plus long d'abord).
 * Renvoie le passage visible, 'opened' si un élément replié vient d'être ouvert, sinon null.
 */
function locate(query) {
  const phrase = normalize(query).trim().replace(/\s+/g, ' ');
  const words = phrase.split(' ').filter((word) => word.length >= 2).sort((a, b) => b.length - a.length);
  const needles = [phrase, ...words];
  const roots = searchRoots();
  for (const root of roots) {
    for (const needle of needles) {
      const range = findRange(root, needle, true);
      if (range) return range;
    }
  }
  for (const root of roots) {
    for (const needle of needles) {
      const range = findRange(root, needle, false);
      if (range && reveal(range.startContainer.parentElement)) return 'opened';
    }
  }
  return null;
}

function inView(range) {
  const rect = range.getBoundingClientRect();
  return rect.height > 0 && rect.top >= 80 && rect.bottom <= window.innerHeight - 40;
}

/** Place le passage au milieu de l'écran. */
function centerOn(range) {
  const rect = range.getBoundingClientRect();
  const top = Math.max(0, rect.top + window.scrollY - window.innerHeight / 2 + rect.height / 2);
  window.scrollTo({ top, behavior: 'smooth' });
}

function ensureStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `::highlight(${HIGHLIGHT_NAME}) { background-color: rgba(200, 164, 77, 0.45); color: inherit; }`;
  document.head.appendChild(style);
}

/**
 * Arrivée depuis un résultat de recherche (?recherche=…) : défilement jusqu'au
 * premier passage visible contenant le mot, surligné sans modifier le DOM
 * (API CSS Custom Highlight ; sans elle, seul le défilement a lieu).
 */
export function useSearchHighlight() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const query = new URLSearchParams(search).get(SEARCH_HIGHLIGHT_PARAM);
    // Accueil validé par le client : aucun effet visuel ajouté.
    // Visionneuse PDF : elle surligne elle-même dans le document.
    if (!query || !query.trim() || pathname === '/' || pathname.replace(/\/$/, '') === '/document') return undefined;
    let tries = 0;
    let timer = 0;
    let cancelled = false;
    let checks = [];
    const highlights = typeof CSS !== 'undefined' ? CSS.highlights : undefined;

    const attempt = () => {
      if (cancelled) return;
      const range = locate(query);
      if (range === 'opened') {
        // Accordéon / onglet ouvert : on cherche à nouveau une fois le contenu affiché.
        tries += 1;
        if (tries < MAX_TRIES) timer = window.setTimeout(attempt, RETRY_DELAY);
        return;
      }
      if (!range) {
        tries += 1;
        if (tries < MAX_TRIES) timer = window.setTimeout(attempt, RETRY_DELAY);
        return;
      }
      if (highlights && typeof Highlight !== 'undefined') {
        ensureStyle();
        highlights.set(HIGHLIGHT_NAME, new Highlight(range));
      }
      centerOn(range);
      // Les pages peuvent encore défiler d'elles-mêmes (onglet, accordéon qui s'ouvre) :
      // on vérifie ensuite que le passage est bien à l'écran.
      checks = [700, 1500].map((delay) => window.setTimeout(() => {
        if (!cancelled && !inView(range)) centerOn(range);
      }, delay));
    };

    // Attendre la fin du rendu, des polices et du défilement vers l'ancre.
    const fontsReady = document.fonts?.ready || Promise.resolve();
    fontsReady.then(() => { timer = window.setTimeout(attempt, 300); });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      checks.forEach((id) => window.clearTimeout(id));
      highlights?.delete(HIGHLIGHT_NAME);
    };
  }, [pathname, search, hash]);
}
