import { useMemo, useState } from 'react';
import SecondaryLayout from '@/components/layout/SecondaryLayout';
import PageHero from '@/components/ui/PageHero';
import { RECRUITMENT_OFFERS } from '@/data/recruitment';
import { useLanguage } from '@/i18n/LanguageProvider';
import { useSecondaryT } from '@/i18n/useSecondaryT';
import { assetUrl } from '@/lib/paths';
import { normalize } from '@/lib/text';

/** Texte sur lequel porte la recherche d'une offre (intitulé, référence, lieu, résumé). */
function offerSearchText(offer, lang) {
  const localized = offer[lang] || offer.fr || {};
  return normalize([localized.title, localized.summary, offer.reference, offer.location].filter(Boolean).join(' '));
}

/** Une offre de recrutement : informations clés + téléchargement de l'avis. */
function OfferCard({ offer, lang, t }) {
  const localized = offer[lang] || offer.fr || {};
  const rows = [
    [t('recruitRef'), offer.reference],
    [t('recruitPublished'), offer.publishedAt],
    [t('recruitDeadline'), offer.deadline],
    [t('recruitLocation'), offer.location]
  ].filter(([, value]) => Boolean(value));
  return (
    <article className="bank-card bank-offer-card" style={{ alignItems: 'stretch', textAlign: 'start' }}>
      <h3 className="bank-card-name">{localized.title}</h3>
      {localized.summary && <p style={{ margin: 0 }}>{localized.summary}</p>}
      <dl style={{ display: 'grid', gap: '0.35rem', margin: 0, width: '100%' }}>
        {rows.map(([label, value]) => (
          <div key={label} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <dt style={{ fontWeight: 800, margin: 0 }}>{`${label} :`}</dt>
            <dd style={{ margin: 0 }}>{value}</dd>
          </div>
        ))}
      </dl>
      {offer.pdf && (
        <a className="bank-card-download" href={assetUrl(offer.pdf)} download>
          <i className="fa-solid fa-download" aria-hidden="true"></i>{` ${t('recruitDownload')}`}
        </a>
      )}
    </article>
  );
}

function RecrutementContent() {
  const t = useSecondaryT();
  const { lang } = useLanguage();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const needle = normalize(query).trim();
    if (!needle) return RECRUITMENT_OFFERS;
    const words = needle.split(/\s+/).filter(Boolean);
    return RECRUITMENT_OFFERS.filter((offer) => {
      const text = offerSearchText(offer, lang);
      return words.every((word) => text.includes(word));
    });
  }, [query, lang]);

  const emptyMessage = RECRUITMENT_OFFERS.length === 0 ? t('recruitEmpty') : t('recruitNoResult');

  return (
    <main>
      <PageHero title={t('recruit')} body={t('recruitBody')} />
      <section className="section" id="offres">
        <div className="container">
          <div className="medical-partner-filters" style={{ gridTemplateColumns: 'minmax(240px, 1fr)' }}>
            <label>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('recruitSearch')}
                aria-label={t('recruitSearch')}
              />
            </label>
          </div>
          {results.length > 0 ? (
            <div className="bank-offers-grid">
              {results.map((offer) => (
                <OfferCard key={offer.id} offer={offer} lang={lang} t={t} />
              ))}
            </div>
          ) : (
            <p className="culture-partner-empty">{emptyMessage}</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default function RecrutementPage() {
  return (
    <SecondaryLayout activePage="recrutement-carrieres">
      <RecrutementContent />
    </SecondaryLayout>
  );
}
