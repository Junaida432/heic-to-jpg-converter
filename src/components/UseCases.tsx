import React from 'react';
import { Inline } from './Inline';
import { getUi } from '../i18n';
import { SupportedLang } from '../types';

const KEY_BY_ROUTE: Record<string, string> = {
  '/': 'home',
  '/heic-to-jpg': 'jpg',
  '/heic-to-png': 'png',
  '/heic-to-webp': 'webp',
  '/batch-heic-converter': 'batch',
  '/heic-to-pdf': 'pdf',
  guide: 'guide'
};

/**
 * One contextual paragraph per page with long-tail anchors to the sibling
 * converters and the relevant guide, in the page's own language. The text
 * lives in each locale's ui.json (useCases); {lang} in a link becomes the
 * locale prefix, and the PDF/guide links stay English because those pages
 * only exist in English.
 */
export function UseCases({ lang, routeKey }: { lang: SupportedLang; routeKey: string }) {
  const text = getUi(lang).useCases?.[KEY_BY_ROUTE[routeKey] ?? 'home'];
  if (!text) return null;
  const resolved = text.split('/{lang}/').join(lang === 'en' ? '/' : `/${lang}/`);
  return (
    <p className="mx-auto mt-14 max-w-[46rem] text-[17px] leading-[1.75] text-slate-700">
      <Inline text={resolved} />
    </p>
  );
}
