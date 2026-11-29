import { siteContent } from '../../data/siteContent';
import { Container } from './Container';

const linkClass =
  'body-6 inline-flex min-h-11 items-center text-[var(--text-secondary)] transition-colors duration-300 ease-[var(--ease-out)] hover:text-[var(--text-primary)] md:min-h-8';

/** Quiet footer: wordmark and one line, two short link columns, contact, then legal. */
export function Footer() {
  const { brand, footer } = siteContent;

  return (
    <footer className="border-t border-[var(--rule)] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Container>
        <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-20">
          <div className="col-span-2 md:col-span-5">
            <a href="#main" className="heading-6 inline-flex min-h-11 items-center text-[var(--text-primary)] md:min-h-0">
              {brand.shortName}
            </a>
            <p className="body-6 mt-3 max-w-xs text-[var(--text-secondary)]">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer" className="col-span-2 grid grid-cols-2 gap-8 md:col-span-4">
            {footer.columns.map((col) => (
              <div key={col.heading}>
                <h2 className="caption-1 text-[var(--text-tertiary)]">{col.heading}</h2>
                <ul className="mt-3 flex flex-col">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="col-span-2 md:col-span-3">
            <h2 className="caption-1 text-[var(--text-tertiary)]">Contact</h2>
            <a href={`mailto:${brand.email}`} className={`${linkClass} mt-3 break-all`}>
              {brand.email}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--rule)] py-6 md:flex-row md:items-center md:justify-between">
          <p className="caption-5 text-[var(--text-tertiary)]">
            © {brand.copyrightYear} {brand.name}
          </p>
          <div className="flex items-center gap-6">
            {footer.legalLinks.map((link) => (
              <a key={link.label} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
