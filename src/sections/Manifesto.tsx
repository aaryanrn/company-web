import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';

export function Manifesto() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="manifesto"
      className="spatial-contrast relative overflow-hidden border-y border-[var(--border-contrast)] py-24 md:py-32 text-[var(--text-contrast-primary)]"
    >
      <img
        src={siteContent.manifesto.backdropImage.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[var(--bg-contrast)] opacity-85"
      />

      <Container variant="editorial" className="relative z-10">
        <SectionHeader
          eyebrow={siteContent.manifesto.eyebrow}
          headline={siteContent.manifesto.headline}
          theme="dark"
        />

        <div className="mt-16 divide-y divide-[var(--border-contrast)] border-y border-[var(--border-contrast)]">
          {siteContent.manifesto.principles.map((item, idx) => (
            <motion.div
              key={item.index}
              {...getRevealProps(reducedMotion, idx * 0.06)}
              className="group grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
            >
              <div className="md:col-span-5 flex items-baseline gap-4">
                <span className="text-[13px] font-semibold text-[var(--text-contrast-secondary)] tabular-metric">
                  {item.index}
                </span>
                <h3 className="display-heading text-[24px] sm:text-[28px] text-[var(--text-contrast-primary)] transition-transform duration-200 group-hover:translate-x-1">
                  {item.statement}
                </h3>
              </div>
              <p className="prose-measure text-[17px] leading-[1.5] text-[var(--text-contrast-secondary)] md:col-span-7">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
