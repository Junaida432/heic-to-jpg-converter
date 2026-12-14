'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackPageView } from '../analytics';

/**
 * Reports a page view when the visitor moves between pages without a full
 * reload. The first view is already sent by the GA config call in
 * loadAnalytics(), and nothing is sent at all before cookie consent –
 * trackPageView() is a no-op until analytics has loaded.
 */
export function AnalyticsTracker() {
  const pathname = usePathname();
  const firstPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;
    if (firstPath.current === null) {
      firstPath.current = pathname;
      return;
    }
    if (firstPath.current === pathname) return;
    firstPath.current = pathname;
    trackPageView(pathname, document.title);
  }, [pathname]);

  return null;
}
