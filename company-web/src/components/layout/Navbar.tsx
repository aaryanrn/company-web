import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteContent } from '../../data/siteContent';
import { EASE_OUT, useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../ui/Button';
import { RollText } from '../ui/RollText';

/** The Vektor mark: an accent V chevron. Shared with the footer. */
export function BrandMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        d="M4.5 5.5 L12 19 L19.5 5.5"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // The visible section that comes first in document order wins.
        setActive(ids.find((id) => visible.has(id)) ?? '');
      },
      // A thin band ~35% down the viewport decides what is current.
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const SECTION_IDS = siteContent.nav.links.map((l) => l.href.replace('#', ''));
export function Navbar() {
  const { brand, nav } = siteContent;
  const reducedMotion = useReducedMotion();
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Scroll lock (html overflow also halts Lenis), Escape, and a focus trap while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const { overflow } = root.style;
    root.style.overflow = 'hidden';

    sheetRef.current?.querySelector<HTMLElement>('a')?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !sheetRef.current) return;
      const focusables = [
        toggleRef.current,
        ...Array.from(sheetRef.current.querySelectorAll<HTMLElement>('a[href], button')),
      ].filter((el): el is HTMLElement => el !== null);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      root.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);
  // Links rise 24px, 60ms apart; the whole sequence stays inside 400ms.
  const linkMotion = (i: number) =>
    reducedMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 - Math.min(i, 3) * 0.06, delay: Math.min(i, 3) * 0.06, ease: EASE_OUT },
        };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="pointer-events-auto flex h-12 w-full max-w-max items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-surface)_80%,transparent)] py-1.5 pl-4 pr-1.5 backdrop-blur-xl backdrop-saturate-150 max-md:w-full max-md:max-w-none max-md:justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 rounded-full pr-2 text-[var(--text-primary)]"
            aria-label={`${brand.name}, back to top`}
            onClick={close}
          >
            <BrandMark />
            <span className="title-4">{brand.shortName}</span>
          </a>

          <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-[var(--rule)] md:block" />

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center">
              {nav.links.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={`group title-4 flex rounded-full px-3 py-2 transition-colors duration-300 ease-[var(--ease-out)] ${
                        isActive ? 'text-[var(--accent-text)]' : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <RollText>{link.label}</RollText>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>


          <div className="flex items-center gap-1 md:pl-2">
            <Button href={nav.cta.href} size="sm" onClick={close}>
              {nav.cta.label}
            </Button>

            <button
              ref={toggleRef}
              type="button"
              className="relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ease-[var(--ease-out)] hover:bg-[var(--bg-elevated)] active:scale-[0.98] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                aria-hidden="true"
                className={`absolute h-px w-4 bg-[var(--text-primary)] transition-transform duration-500 ease-[var(--ease-out)] ${
                  open ? 'rotate-45' : '-translate-y-1'
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-px w-4 bg-[var(--text-primary)] transition-transform duration-500 ease-[var(--ease-out)] ${
                  open ? '-rotate-45' : 'translate-y-1'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* The sheet lives outside <header>: backdrop-filter there would trap position: fixed. */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={sheetRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.3, ease: EASE_OUT }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[color-mix(in_srgb,var(--bg-canvas)_96%,transparent)] px-5 pb-10 pt-24 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex-1">
              <ul className="flex flex-col">
                {nav.links.map((link, i) => {
                  const isActive = active === link.href.slice(1);
                  return (
                    <motion.li key={link.href} {...linkMotion(i)}>
                      <a
                        href={link.href}
                        onClick={close}
                        aria-current={isActive ? 'location' : undefined}
                        className={`heading-3 flex py-4 ${
                          isActive ? 'text-[var(--accent-text)]' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {link.label}
                      </a>
                      <span aria-hidden="true" className="rule" />
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <motion.div {...linkMotion(4)} className="mt-10">
              <a href={`mailto:${brand.email}`} className="caption-2 text-[var(--text-secondary)]">
                {brand.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
