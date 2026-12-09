import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import SecondaryLayout from '@/components/layout/SecondaryLayout';
import PageHero from '@/components/ui/PageHero';
import { useLanguage } from '@/i18n/LanguageProvider';
import { withSearchHighlight } from '@/hooks/useSearchHighlight';
import { url } from '@/lib/paths';
import { documentHref, documentMatch, getLoadedContentEntries, getLoadedPageSearchText, getNewsSearchEntries, loadContentIndex, searchEntries } from './searchEngine';
import { SEARCH_INDEX, SEARCH_PAGE_KEYWORDS } from './searchIndex';
import { searchPageLabels } from './searchPageLabels';

function SearchContent() {
  const { lang } = useLanguage();
  const t = (key) => searchPageLabels[lang]?.[key] || searchPageLabels.fr[key] || key;
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = (searchParams.get('q') || '').trim();
  const [value, setValue] = useState(query);
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => setValue(query), [query]);

  // Index de contenu (prestations, documents, pages) : chargé à l'ouverture de la page.
  useEffect(() => {
    let alive = true;
    loadContentIndex().then(() => { if (alive) setContentReady(true); });
    return () => { alive = false; };
  }, []);

  const submit = (event) => {
    event.preventDefault();
    const q = value.trim();
    navigate(`/search${q ? `?q=${encodeURIComponent(q)}` : ''}`);
  };

  const entries = SEARCH_INDEX.concat(getNewsSearchEntries(lang), contentReady ? getLoadedContentEntries(lang) : []);
  const results = query ? searchEntries(query, entries, t, SEARCH_PAGE_KEYWORDS, getLoadedPageSearchText()) : [];
  const hits = results.map(({ entry, label }) => ({ ...entry, label }));
  const q = query;
  // Sous-titre lisible : résumé, sinon fil d'Ariane (Accueil › Rubrique › Page).
  const describe = (entry) => {
    if (entry.summary) return entry.summary;
    if (entry.kind === 'document') {
      const match = documentMatch(entry, query);
      return match ? `${t('search.document')} · ${t('search.page')} ${match.page} — ${match.snippet}` : t('search.document');
    }
    const trail = [entry.key !== 'home' && t('home'), entry.parent && t(entry.parent), entry.label || t(entry.key)];
    return trail.filter(Boolean).join(' › ');
  };

  return (
    <main>
      <PageHero className="search-hero" kicker={{ icon: 'fa-solid fa-magnifying-glass', text: t('search.kicker') }} title={t('search.title')} body={t('search.body')} />
      <section className="section search-results-section">
        <div className="container">
          <form className="search-page-form" id="search-page-form" role="search" onSubmit={submit}>
            <label className="sr-only" htmlFor="search-page-input">{t('search.inputLabel')}</label>
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <input id="search-page-input" type="search" autoComplete="off" spellCheck="false" placeholder={t('search.placeholder')} aria-label={t('search.inputLabel')} value={value} onChange={(event) => setValue(event.target.value)} />
            <button className="btn btn-primary" type="submit">{t('search.button')}</button>
          </form>

          <div className="search-page-summary" id="search-page-summary">
            {q ? `${hits.length} ${t('search.count')} ${t('search.for')} "${query}"` : ''}
          </div>
          <div className="search-page-results" id="search-page-results">
            {!q && <div className="search-page-empty">{t('search.emptyStart')}</div>}
            {q && !hits.length && <div className="search-page-empty">{t('search.empty')}</div>}
            {hits.map((entry) => (
              <a key={entry.key} className="search-page-result" href={entry.kind === 'document' ? documentHref(url(entry.url), documentMatch(entry, query)) : withSearchHighlight(url(entry.url), query)}>
                <span className="search-page-result-icon"><i className={`fa-solid ${entry.icon}`} aria-hidden="true"></i></span>
                <span>
                  <h2>{entry.label || t(entry.key)}</h2>
                  <p>{describe(entry)}</p>
                </span>
                <i className="fa-solid fa-arrow-right search-page-result-arrow" aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function SearchPage() {
  return (
    <SecondaryLayout activePage="search">
      <SearchContent />
    </SecondaryLayout>
  );
}
