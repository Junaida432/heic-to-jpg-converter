import React from 'react';
import { AppLink } from './AppLink';
import { GUIDES, getGuide } from '@locales/en/content/guides';
import { buildLangPath, getUi } from '../i18n';
import { SupportedLang } from '../types';

/**
 * Related converters + guides, rendered the same way in every language:
 * tool cards point at the same language's pages (the PDF converter only
 * exists in English, so that one card links to the English page), guide
 * cards point at the English guides. Labels come from the locale's ui.json.
 */
export function RelatedLinks({
  lang = 'en',
  tools,
  guides
}: {
  lang?: SupportedLang;
  tools: string[];
  guides: string[];
}) {
  const ui = getUi(lang);
  const toolLabels: Record<string, string> = {
    '/heic-to-jpg': ui.cardJpg,
    '/heic-to-png': ui.cardPng,
    '/heic-to-webp': ui.cardWebp,
    '/heic-to-pdf': ui.cardPdf,
    '/batch-heic-converter': ui.navBatch
  };
  const guideItems = guides.map((s) => getGuide(s)).filter((g): g is NonNullable<ReturnType<typeof getGuide>> => Boolean(g));
  if (!tools.length && !guideItems.length) return null;
  const cardClass =
    'flex min-h-[44px] items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-blue-700 font-medium leading-snug hover:border-blue-300 hover:bg-blue-50/50';
  return (
    <section className="mt-16 max-w-[46rem] mx-auto grid gap-10 sm:grid-cols-2" aria-label={ui.relatedTools}>
      {tools.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3">{ui.relatedTools}</h2>
          <ul className="space-y-2">
            {tools.map((t) => (
              <li key={t}>
                <AppLink href={t === '/heic-to-pdf' ? t : buildLangPath(lang, t)} className={cardClass}>
                  {toolLabels[t] ?? t}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      )}
      {guideItems.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3">{ui.relatedGuides}</h2>
          <ul className="space-y-2">
            {guideItems.map((g) => (
              <li key={g.slug}>
                <AppLink href={`/guides/${g.slug}`} className={cardClass}>
                  {g.h1}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export { GUIDES };
