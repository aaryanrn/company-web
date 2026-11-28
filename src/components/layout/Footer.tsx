import { siteContent } from '../../data/siteContent';
import { Container } from './Container';

export function Footer() {
  return (
    <footer className="spatial-band border-t border-[var(--border-subtle)] py-16">
      <Container variant="editorial">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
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
            <p className="mt-4 max-w-[34ch] text-[14px] leading-[1.5] text-[var(--text-secondary)]">
              {siteContent.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {siteContent.footer.columns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-[12px] font-semibold tracking-[0.02em] text-[var(--text-primary)]">
                  {column.heading}
                </h3>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-block py-0.5 text-[13px] text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-text)] break-all sm:break-normal"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-[var(--text-secondary)]">
            &copy; {siteContent.brand.copyrightYear} {siteContent.brand.name}. All rights reserved.
          </p>
          <p className="text-[12px] text-[var(--text-secondary)]">
            {siteContent.brand.availability}
          </p>
        </div>
      </Container>
    </footer>
  );
}
