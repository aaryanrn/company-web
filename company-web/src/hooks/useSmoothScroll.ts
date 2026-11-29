import { useEffect } from 'react';

/**
 * Lenis smooth scroll on desktop pointer devices only.
 * Skipped for touch screens and prefers-reduced-motion. Keeps native scroll semantics,
 * so position: sticky, anchors and keyboard scrolling still work.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    let frame = 0;
    let destroyed = false;
    let lenis: import('lenis').default | null = null;

    void import('lenis').then(({ default: Lenis }) => {
      if (destroyed) return;
      lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 } });
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);
}
