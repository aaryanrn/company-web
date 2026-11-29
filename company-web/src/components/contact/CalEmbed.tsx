import { useEffect } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';

const NAMESPACE = 'vektor-intro';

/** Cal.com needs literal values, so read the live palette tokens. */
function paletteFromTokens() {
  const root = document.documentElement;
  const brand = getComputedStyle(root).getPropertyValue('--accent').trim();
  const theme: 'dark' | 'light' = root.dataset.palette === 'night' ? 'dark' : 'light';
  return { brand, theme };
}

/** Loaded lazily via React.lazy only when a Cal.com link is configured. */
export default function CalEmbed({ calLink }: { calLink: string }) {
  useEffect(() => {
    let cancelled = false;
    const { brand, theme } = paletteFromTokens();
    void getCalApi({ namespace: NAMESPACE }).then((cal) => {
      if (cancelled) return;
      cal('ui', {
        theme,
        cssVarsPerTheme: {
          light: { 'cal-brand': brand },
          dark: { 'cal-brand': brand },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Cal
      namespace={NAMESPACE}
      calLink={calLink}
      config={{ layout: 'month_view', theme: paletteFromTokens().theme }}
      style={{ width: '100%', height: '100%', minHeight: 560, overflow: 'auto' }}
    />
  );
}
