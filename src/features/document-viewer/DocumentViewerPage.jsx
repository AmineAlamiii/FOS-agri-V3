import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SecondaryLayout from '@/components/layout/SecondaryLayout';
import PageHero from '@/components/ui/PageHero';
import { usePageT } from '@/i18n/usePageT';
import { url } from '@/lib/paths';
import { boxHighlights, searchNeedles, textHighlights } from './highlights';
import { viewerI18n } from './viewer.i18n';

/** Seuls les PDF du site (public/assets/…) peuvent être ouverts. */
function safeDocumentPath(value) {
  const path = (value || '').replace(/^\.?\//, '');
  if (!/^assets\/[^?#]+\.pdf$/i.test(path) || path.split('/').includes('..')) return null;
  return path;
}

/** Adresse publique d'un fichier du site (espaces et accents encodés). */
const fileUrl = (path) => encodeURI(url(path));

/** pdf.js n'est chargé que sur cette page. */
async function loadPdfJs() {
  const [pdfjs, worker] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url')
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  return pdfjs;
}

/** Une page : image (canvas) dessinée quand elle approche de l'écran, surlignages par-dessus. */
function PdfPage({ pdf, number, ratio, highlights, activeIndex, label, registerHighlight }) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { rootMargin: '600px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    let task = null;
    let cancelled = false;
    pdf.getPage(number).then((page) => {
      if (cancelled || !canvasRef.current || !wrapperRef.current) return;
      const base = page.getViewport({ scale: 1 });
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const scale = (wrapperRef.current.clientWidth / base.width) * pixelRatio;
      const viewport = page.getViewport({ scale });
      const canvas = canvasRef.current;
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      task = page.render({ canvas, viewport });
      task.promise.catch(() => {});
    });
    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [pdf, number, visible]);

  return (
    <figure className="pdf-viewer-page" ref={wrapperRef} style={{ aspectRatio: ratio }} aria-label={label}>
      <canvas ref={canvasRef} className="pdf-viewer-canvas" />
      {highlights.map((box) => (
        <span
          key={box.index}
          ref={(element) => registerHighlight(box.index, element)}
          className={`pdf-viewer-hit${box.index === activeIndex ? ' is-active' : ''}`}
          style={{ left: `${box.x * 100}%`, top: `${box.y * 100}%`, width: `${box.w * 100}%`, height: `${box.h * 100}%` }}
        />
      ))}
    </figure>
  );
}

function DocumentViewerContent() {
  const t = usePageT(viewerI18n);
  const [params] = useSearchParams();
  const filePath = safeDocumentPath(params.get('fichier'));
  const query = (params.get('recherche') || '').trim();
  const startPage = Math.max(1, Number(params.get('page')) || 1);
  const title = (params.get('titre') || '').trim() || t('defaultTitle');

  const [state, setState] = useState({ status: filePath ? 'loading' : 'invalid' });
  const [active, setActive] = useState(0);
  const hitElements = useRef(new Map());
  const scrolledOnce = useRef(false);

  // Chargement : document, taille des pages et zones à surligner.
  useEffect(() => {
    if (!filePath) return undefined;
    let cancelled = false;
    let loadingTask = null;
    (async () => {
      try {
        const pdfjs = await loadPdfJs();
        loadingTask = pdfjs.getDocument({ url: fileUrl(filePath) });
        const pdf = await loadingTask.promise;
        const boxes = await fetch(fileUrl(`search-boxes/${filePath}.json`))
          .then((response) => (response.ok ? response.json() : null))
          .catch(() => null);
        const needles = searchNeedles(query);
        const pages = [];
        let index = 0;
        for (let number = 1; number <= pdf.numPages; number += 1) {
          const page = await pdf.getPage(number);
          const viewport = page.getViewport({ scale: 1 });
          let found = [];
          if (needles.length) {
            const ocrWords = boxes?.pages?.[number];
            found = ocrWords
              ? boxHighlights(ocrWords, boxes.scale || 10000, needles)
              : textHighlights((await page.getTextContent()).items, viewport, pdfjs.Util.transform, needles);
          }
          found.sort((a, b) => a.y - b.y || a.x - b.x);
          pages.push({
            number,
            ratio: `${viewport.width} / ${viewport.height}`,
            highlights: found.map((box) => ({ ...box, index: index++ }))
          });
        }
        if (cancelled) return;
        const all = pages.flatMap((page) => page.highlights.map((box) => ({ ...box, page: page.number })));
        const first = all.findIndex((box) => box.page >= startPage);
        setActive(first > -1 ? first : 0);
        setState({ status: 'ready', pdf, pages, total: all.length });
      } catch {
        if (!cancelled) setState({ status: 'error' });
      }
    })();
    return () => {
      cancelled = true;
      loadingTask?.destroy();
    };
  }, [filePath, query, startPage]);

  const registerHighlight = useCallback((index, element) => {
    if (element) hitElements.current.set(index, element);
    else hitElements.current.delete(index);
  }, []);

  // Défilement jusqu'à l'occurrence active (ou jusqu'à la page demandée).
  useEffect(() => {
    if (state.status !== 'ready') return;
    const behavior = scrolledOnce.current ? 'smooth' : 'auto';
    const target = state.total
      ? hitElements.current.get(active)
      : document.getElementById(`pdf-page-${startPage}`);
    target?.scrollIntoView({ block: 'center', behavior });
    scrolledOnce.current = true;
  }, [state, active, startPage]);

  const pageLabel = useMemo(() => (number) => `${t('page')} ${number} ${t('of')} ${state.pages?.length || 0}`, [t, state.pages]);
  const move = (step) => setActive((current) => (current + step + state.total) % state.total);

  return (
    <main>
      <PageHero className="pdf-viewer-hero" kicker={{ icon: 'fa-solid fa-file-pdf', text: t('kicker') }} title={title} />
      <section className="section pdf-viewer-section">
        <div className="container">
          <div className="pdf-viewer-toolbar">
            <button type="button" className="btn btn-secondary pdf-viewer-back" onClick={() => window.history.back()}>
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> <span>{t('back')}</span>
            </button>
            {state.status === 'ready' && query && (
              <div className="pdf-viewer-nav" aria-live="polite">
                {state.total > 0 ? (
                  <span className="pdf-viewer-count">{`${state.total} ${t('occurrences')} "${query}"`}</span>
                ) : (
                  <span className="pdf-viewer-count">{t('noOccurrence')}</span>
                )}
              </div>
            )}
            {filePath && (
              <a className="btn btn-primary pdf-viewer-download" href={fileUrl(filePath)} target="_blank" rel="noopener" download>
                <i className="fa-solid fa-download" aria-hidden="true"></i> <span>{t('download')}</span>
              </a>
            )}
          </div>

          {state.status === 'loading' && <p className="pdf-viewer-message">{t('loading')}</p>}
          {state.status === 'invalid' && <p className="pdf-viewer-message">{t('invalid')}</p>}
          {state.status === 'error' && <p className="pdf-viewer-message">{t('error')}</p>}
          {state.status === 'ready' && (
            <div className="pdf-viewer-pages">
              {state.pages.map((page) => (
                <div key={page.number} id={`pdf-page-${page.number}`} className="pdf-viewer-page-block">
                  <PdfPage
                    pdf={state.pdf}
                    number={page.number}
                    ratio={page.ratio}
                    highlights={page.highlights}
                    activeIndex={active}
                    label={pageLabel(page.number)}
                    registerHighlight={registerHighlight}
                  />
                  <p className="pdf-viewer-page-number">{pageLabel(page.number)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {state.status === 'ready' && state.total > 0 && (
        // Barre flottante, hors de .section (animations au défilement) : toujours visible.
        <div className="pdf-viewer-float" role="group" aria-label={t('kicker')}>
          <button type="button" className="pdf-viewer-step" aria-label={t('previous')} title={t('previous')} onClick={() => move(-1)}>
            <i className="fa-solid fa-chevron-up" aria-hidden="true"></i>
          </button>
          <span className="pdf-viewer-float-count" aria-live="polite">{`${active + 1} / ${state.total}`}</span>
          <button type="button" className="pdf-viewer-step" aria-label={t('next')} title={t('next')} onClick={() => move(1)}>
            <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
          </button>
        </div>
      )}
    </main>
  );
}

export default function DocumentViewerPage() {
  return (
    <SecondaryLayout activePage="document">
      <DocumentViewerContent />
    </SecondaryLayout>
  );
}
