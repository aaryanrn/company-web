import { motion } from 'framer-motion';
import { Check } from '@phosphor-icons/react';
import { siteContent } from '../data/siteContent';
import { Button } from '../components/ui/Button';
import { VektorConsole } from '../components/console/VektorConsole';
import { EASE_OUT, useReducedMotion } from '../hooks/useReducedMotion';

/**
 * The five part hero (DESIGN.md §4): outcome headline, one specific subheadline, one CTA,
 * a real interface visual (the Vektor console) and one trust line.
 */
export function ConsoleHero() {
  const { hero } = siteContent;
  const reduced = useReducedMotion();

  // Mask rise: each line slides up from behind its own clip. Transform only.
  const lineMotion = (i: number) =>
    reduced
      ? {}
      : {
          initial: { y: '110%' },
          animate: { y: '0%' },
          transition: { duration: 0.9, delay: 0.1 + i * 0.09, ease: EASE_OUT },
        };
  const fadeUp = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE_OUT },
        };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex items-center bg-[var(--bg-canvas)] pb-20 pt-32 lg:min-h-[100svh] lg:pb-24 lg:pt-36"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <h1 className="heading-1">
            {hero.headlineLines.map((line, i) => (
              <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <motion.span {...lineMotion(i)} className="hero-gradient block sm:whitespace-nowrap">
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fadeUp(0.45)} className="body-7 mt-8 max-w-[480px] text-[var(--text-secondary)]">
            {hero.subheadline}
          </motion.p>

          <motion.div {...fadeUp(0.55)} className="mt-10">
            <Button href={hero.primaryCta.href} withArrow>
              {hero.primaryCta.label}
            </Button>
          </motion.div>

          <motion.ul
            {...fadeUp(0.65)}
            aria-label="What you can count on"
            className="caption-4 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[var(--text-tertiary)] sm:gap-x-2"
          >
            {hero.badges.slice(0, 3).map((badge, i) => (
              <li key={badge} className="flex items-center gap-1.5">
                {i > 0 && (
                  <span aria-hidden="true" className="mr-0.5 hidden text-[var(--text-tertiary)] sm:inline">
                    ·
                  </span>
                )}
                <Check weight="bold" className="h-3.5 w-3.5 text-[var(--status-success)]" aria-hidden="true" />
                {badge}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="min-w-0"
          {...(reduced
            ? {}
            : {
                initial: { opacity: 0, y: 32 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 1, delay: 0.3, ease: EASE_OUT },
              })}
        >
          <VektorConsole />
        </motion.div>
      </div>
    </section>
  );
}
