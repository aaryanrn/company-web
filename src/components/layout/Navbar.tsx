import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { Container } from './Container';
import { Button } from '../ui/Button';

export function Navbar() {
  const { isScrolled } = useScrollPosition(8);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        className={`sticky top-0 z-40 h-[50px] w-full border-b border-[rgba(0,0,0,0.08)] backdrop-blur-md transition-colors duration-200 ${
          isScrolled ? 'bg-white/90' : 'bg-white/80'
        }`}
      >
        <Container variant="bento" className="flex h-full items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-[#1D1D1F]"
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
                stroke="#1D1D1F"
                strokeWidth="1.5"
              />
              <path
                d="M5 5.5L8 10.5L11 5.5"
                stroke="#0066CC"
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
                className="text-[13px] font-normal text-[#1D1D1F]/80 transition-colors hover:text-[#1D1D1F]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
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
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </Container>
      </header>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-[50px] bottom-0 z-30 flex flex-col justify-between bg-white px-6 py-8 md:hidden"
        >
          <nav className="flex flex-col border-t border-[rgba(0,0,0,0.08)]">
            {siteContent.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="border-b border-[rgba(0,0,0,0.08)] py-4 text-[21px] font-medium tracking-[-0.02em] text-[#1D1D1F]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 border-t border-[rgba(0,0,0,0.08)] pt-6">
            <Button
              href={siteContent.nav.ctaHref}
              onClick={closeMobileMenu}
              variant="primary"
              size="lg"
              className="w-full"
            >
              {siteContent.nav.ctaLabel}
            </Button>
            <p className="text-center text-[13px] text-[#6E6E73]">
              {siteContent.brand.email} · {siteContent.brand.responseSla}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
