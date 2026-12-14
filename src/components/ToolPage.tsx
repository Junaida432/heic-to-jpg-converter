import React from 'react';
import { SupportedLang } from '../types';
import { getConfig, getConverterStrings, getHomeSections, getToolSections, getChrome, getNavLabels, buildLangPath } from '../i18n';
import { Breadcrumbs } from './Breadcrumbs';
import { ConverterWidget } from './ConverterWidget';
import { HowToGuide } from './HowToGuide';
import { ComparisonTable } from './ComparisonTable';
import { FaqSection } from './FaqSection';
import { Prose, Sections } from './LongForm';
import { RelatedLinks } from './RelatedLinks';
import { TOOL_LONG_FORM } from '@locales/en/content/tools';
import { pageDate, formatDate } from '../dates';
import { ShieldCheck, Images, Archive, SlidersHorizontal, Check, ArrowUp } from 'lucide-react';
import { AppLink } from './AppLink';
import { getUi, hasSubpages } from '../i18n';

export const ToolPage: React.FC<{ lang: SupportedLang; routeKey: string }> = ({ lang, routeKey }) => {
  const cfg = getConfig(lang, routeKey);
  const cs = getConverterStrings(lang);
  const longForm = lang === 'en' ? TOOL_LONG_FORM[routeKey] : undefined;
  const localSections = lang !== 'en' && routeKey === '/' ? getHomeSections(lang) : undefined;
  const toolSections = lang !== 'en' && routeKey !== '/' ? getToolSections(lang, routeKey) : undefined;
  const siblingTools = ['/heic-to-jpg', '/heic-to-png', '/heic-to-webp', '/batch-heic-converter'].filter((t) => t !== routeKey);
  const ui = getUi(lang);
  const siblingLabels: Record<string, string> = {
    '/heic-to-jpg': ui.navJpg,
    '/heic-to-png': ui.navPng,
    '/heic-to-webp': ui.navWebp,
    '/batch-heic-converter': ui.navBatch
  };
  const nav = getNavLabels(lang);
  const trustItems =
    lang === 'en'
      ? ['Free', 'No sign-up', 'No watermark', 'Files never leave your device']
      : [cs.w.freePrivate, ui.privateBadge];
  const featureIcons = [ShieldCheck, Images, Archive, SlidersHorizontal];
  const backToConverter = (
    <p className="mt-12 text-center">
      <a
        href="#converter"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-5 text-sm font-semibold text-blue-800 hover:bg-blue-100"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
        {lang === 'en' ? 'Back to the converter' : cs.ui.browseBtn}
      </a>
    </p>
  );

  return (
    <>
      {routeKey !== '/' && (
        <div className="max-w-3xl mx-auto">
          <Breadcrumbs
            label={getChrome(lang).breadcrumb}
            items={[{ label: getNavLabels(lang).home, href: buildLangPath(lang, '/') }, { label: cfg.h1 }]}
          />
        </div>
      )}
      <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
        {cfg.badge && (
          <p className="mb-2 inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">{cfg.badge}</p>
        )}
        <h1 className="text-[1.7rem] sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">{cfg.h1}</h1>
        <p className="mt-2.5 text-[15px] sm:text-lg text-slate-600 leading-relaxed">{cfg.subheading}</p>
        <ul className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-slate-700" aria-label={ui.privateBadge}>
          {trustItems.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {item}
            </li>
          ))}
          <li>
            <AppLink href={buildLangPath(hasSubpages(lang) ? lang : 'en', '/privacy-policy')} className="inline-flex min-h-[44px] items-center text-blue-700 underline-offset-2 hover:underline sm:min-h-0">
              {nav.privacy}
            </AppLink>
          </li>
        </ul>
      </div>

      <ConverterWidget key={`${lang}-${routeKey}`} defaultFormat={cfg.defaultFormat} ui={cs.ui} w={cs.w} />

      {lang === 'en' && pageDate(routeKey) && (
        <p className="mt-3 text-center text-xs text-slate-500">
          Updated <time dateTime={pageDate(routeKey)}>{formatDate(pageDate(routeKey)!)}</time>
        </p>
      )}

      {routeKey === '/' && cfg.features.length > 0 && (
        <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-3 min-[480px]:grid-cols-2">
          {cfg.features.map((feature, i) => {
            const Icon = featureIcons[i % featureIcons.length];
            return (
              <li key={feature} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3.5 text-sm font-medium leading-snug text-slate-800">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            );
          })}
        </ul>
      )}

      {longForm ? (
        <>
          <Prose>
            <Sections sections={longForm.sections} />
          </Prose>
          <ComparisonTable config={cfg} currentLang={lang} />
          <FaqSection faqs={cfg.faqs} currentLang={lang} />
          <RelatedLinks tools={longForm.tools.filter((t) => t !== routeKey)} guides={longForm.guides} />
          {backToConverter}
        </>
      ) : toolSections ? (
        <>
          <Prose>
            <Sections sections={toolSections} />
          </Prose>
          <ComparisonTable config={cfg} currentLang={lang} />
          <FaqSection faqs={cfg.faqs} currentLang={lang} />
          <nav aria-label={nav.converters} className="mx-auto mt-14 max-w-[46rem]">
            <h2 className="mb-3 text-lg font-bold text-slate-900">{nav.converters}</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {siblingTools.map((t) => (
                <li key={t}>
                  <AppLink
                    href={buildLangPath(lang, t)}
                    className="flex min-h-[44px] items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 font-medium leading-snug text-blue-700 hover:border-blue-300 hover:bg-blue-50/50"
                  >
                    {siblingLabels[t] ?? t}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
          {backToConverter}
        </>
      ) : localSections ? (
        <>
          <Prose>
            <Sections sections={localSections} />
          </Prose>
          <ComparisonTable config={cfg} currentLang={lang} />
          <FaqSection faqs={cfg.faqs} currentLang={lang} />
          {backToConverter}
        </>
      ) : (
        <>
          <HowToGuide currentLang={lang} />
          <ComparisonTable config={cfg} currentLang={lang} />
          <FaqSection faqs={cfg.faqs} currentLang={lang} />
          {backToConverter}
        </>
      )}
    </>
  );
};
