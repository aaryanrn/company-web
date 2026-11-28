import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { SPATIAL_EASE, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { HeroWorkflowPreview } from '../components/visuals/HeroWorkflowPreview';

export function Hero() {
  const reducedMotion = useReducedMotion();

  const revealProps = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay, ease: SPATIAL_EASE },
        };

  return (
    <section id="top" className="bg-transparent pt-16 pb-24 md:pt-24 md:pb-32">
      <Container variant="bento">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <motion.p
            {...revealProps(0)}
            className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-text)]"
          >
            {siteContent.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...revealProps(0.05)}
            className="display-heading mt-4 text-[42px] sm:text-[58px] md:text-[68px] text-[var(--text-primary)]"
          >
            {siteContent.hero.headline}
          </motion.h1>

          <motion.p
            {...revealProps(0.1)}
            className="prose-measure mx-auto mt-6 text-[17px] md:text-[19px] text-[var(--text-secondary)]"
          >
            {siteContent.hero.subheadline}
          </motion.p>

          <motion.div
            {...revealProps(0.15)}
            className="mt-8 flex flex-wrap items-center justify-center gap-6"
          >
            <Button href={siteContent.hero.primaryCta.href} variant="primary" size="lg">
              {siteContent.hero.primaryCta.label}
            </Button>
            <Button
              href={siteContent.hero.secondaryCta.href}
              variant="text"
              size="lg"
              withChevron
            >
              {siteContent.hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        {/* Spatial Stage: Architectural photography softly framed behind floating workflow window */}
        <motion.div
          {...revealProps(0.2)}
          className="relative mx-auto mt-14 w-full max-w-[1100px] overflow-hidden rounded-[28px] border border-[var(--border-subtle)] p-3 sm:p-6 md:p-8 shadow-[var(--shadow-elevated)]"
        >
          <img
            src={siteContent.hero.backdropImage.src}
            alt={siteContent.hero.backdropImage.alt}
            loading="eager"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 dark:opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--bg-surface)] via-transparent to-[var(--bg-surface)] opacity-75"
          />

          <HeroWorkflowPreview />
        </motion.div>
      </Container>
    </section>
  );
}
