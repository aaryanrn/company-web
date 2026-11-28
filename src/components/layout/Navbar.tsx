import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { getSpatialTransition, useReducedMotion } from '../../hooks/useReducedMotion';
import type { ThemeMode } from '../../hooks/useTheme';
import { Container } from './Container';
import { Button } from '../ui/Button';

export interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { isScrolled } = useScrollPosition(8);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = (): void => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`spatial-nav sticky top-0 z-40 h-14 w-full border-b border-[var(--border-subtle)] transition-shadow duration-200 ${
          isScrolled ? 'shadow-[var(--shadow-card)]' : ''
        }`}
      >
        <Container variant="bento" className="flex h-full items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="1.5"
                y="1.5"
                width="13"
                height="13"
                rx="3.5"
                stroke="var(--text-primary)"
                strokeWidth="1.5"
              />
              <path
                d="M5 5.5L8 10.5L11 5.5"
                stroke="var(--accent-primary)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{siteContent.brand.name}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {siteContent.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="spatial-elevated flex h-9 w-9 items-center justify-center !rounded-full text-[var(--text-primary)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[var(--bg-hover)] cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <div className="hidden sm:block">
              <Button href={siteContent.nav.ctaHref} variant="primary" size="sm">
                {siteContent.nav.ctaLabel}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="spatial-elevated flex h-9 w-9 items-center justify-center !rounded-full text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--bg-hover)] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>

        {!reducedMotion && (
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[var(--accent-primary)]"
            aria-hidden="true"
          />
        )}
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={spatialTransition}
            className="spatial-card fixed inset-x-0 top-14 bottom-0 z-30 flex flex-col justify-between !rounded-none border-x-0 border-b-0 px-6 py-8 md:hidden"
          >
            <nav className="flex flex-col border-t border-[var(--border-subtle)]">
              {siteContent.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="border-b border-[var(--border-subtle)] py-4 text-[21px] font-medium tracking-[-0.02em] text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent-text)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-6">
              <Button
                href={siteContent.nav.ctaHref}
                onClick={closeMobileMenu}
                variant="primary"
                size="lg"
                className="w-full"
              >
                {siteContent.nav.ctaLabel}
              </Button>
              <p className="text-center text-[13px] text-[var(--text-secondary)]">
                {siteContent.brand.email} · {siteContent.brand.responseSla}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
