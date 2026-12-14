import React from 'react';
import { AppLink } from './AppLink';
import { ShieldCheck } from 'lucide-react';
import { SupportedLang } from '../types';
import { getUi, buildLangPath, getNavLabels, hasSubpages } from '../i18n';
import { SITE } from '../site';

interface FooterProps {
  currentLang: SupportedLang;
  currentRouteKey: string;
}

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  const ui = getUi(currentLang);
  const nav = getNavLabels(currentLang);
  const sub = hasSubpages(currentLang);
  // Languages without translated legal pages link to the English versions
  const legalLang = sub ? currentLang : 'en';

  const legal = [
    { key: '/about', label: nav.about },
    { key: '/contact', label: nav.contact },
    { key: '/privacy-policy', label: nav.privacy },
    { key: '/terms', label: nav.terms }
  ];

  const col = (title: string, list: { key: string; label: string }[], lang = currentLang) => (
    <div>
      <p className="mb-3 text-sm font-semibold text-slate-900">{title}</p>
      <ul className="space-y-0.5">
        {list.map((item) => (
          <li key={item.key}>
            <AppLink href={buildLangPath(lang, item.key)} className="inline-flex min-h-[44px] items-center text-slate-600 hover:text-blue-700 hover:underline underline-offset-2 sm:min-h-0 sm:py-1">
              {item.label}
            </AppLink>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="mt-16 w-full border-t border-slate-200 bg-white text-sm text-slate-600">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 mb-10 sm:grid-cols-2">
          <div className="space-y-3">
            <AppLink href={buildLangPath(currentLang, '/')} className="text-base font-bold tracking-tight text-slate-900">HEIC2</AppLink>
            <p className="text-[13px] leading-relaxed text-slate-500">{ui.footerDesc}</p>
            <p className="flex items-center gap-1.5 text-[13px] font-medium text-emerald-700">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{ui.privateBadge}</span>
            </p>
          </div>
          {col(nav.legal, legal, legalLang)}
        </div>
        <p className="border-t border-slate-200 pt-6 text-xs text-slate-500">
          © {SITE.copyrightYear} {SITE.name} (heic2.tools). {ui.footerRights}
        </p>
      </div>
    </footer>
  );
};
