import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';
import { Container, Section } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

/**
 * How it works: four steps on one line. A thin rule fills with the accent as you scroll
 * through the section (horizontal on desktop, vertical on mobile).
 */
export function ProcessShowcase() {
  const { process, nav } = siteContent;
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 85%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const fill = reduced ? 1 : progress;

  return (
    <Section id="process">
      <Container>
        <SectionHeader label={process.eyebrow} headline={process.headline} />

        <ol ref={trackRef} className="relative mt-8 grid gap-14 pl-10 lg:mt-12 lg:grid-cols-4 lg:gap-10 lg:pl-0 lg:pt-14">
          {/* Track: vertical on mobile, horizontal on desktop */}
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[5px] w-px bg-[var(--rule-strong)] lg:hidden" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute top-0 bottom-0 left-[4.5px] w-0.5 origin-top bg-[var(--accent)] lg:hidden"
          />
          <span aria-hidden="true" className="absolute top-[5px] right-0 left-0 hidden h-px bg-[var(--rule-strong)] lg:block" />
          <motion.span
            aria-hidden="true"
            style={{ scaleX: fill }}
            className="absolute top-[4.5px] right-0 left-0 hidden h-0.5 origin-left bg-[var(--accent)] lg:block"
          />

          {process.steps.map((step, i) => (
            <motion.li key={step.title} {...getRevealProps(reduced, i * 0.08, 24)} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1 -left-10 h-[11px] w-[11px] rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] lg:-top-14 lg:left-0"
              />
              <p className="mono! heading-2 text-[var(--text-tertiary)]">0{i + 1}</p>
              <h3 className="heading-5 mt-6 text-[var(--text-primary)]">{step.title}</h3>
              <p className="body-3 mt-2 max-w-xs text-[var(--text-secondary)]">{step.body}</p>
            </motion.li>
          ))}
        </ol>

        <motion.div
          {...getRevealProps(reduced, 0, 24)}
          className="mt-20 flex flex-col items-start gap-5 sm:flex-row sm:items-center md:mt-28"
        >
          <Button href={nav.cta.href} variant="primary" withArrow>
            {process.cta.label}
          </Button>
          <p className="body-3 text-[var(--text-secondary)]">{process.cta.prompt}</p>
        </motion.div>
      </Container>
    </Section>
  );
}
