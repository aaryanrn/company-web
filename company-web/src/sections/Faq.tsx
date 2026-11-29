import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { EASE_OUT, getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';
import { Container, Section } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';

/** Plus that becomes a minus: the vertical bar rotates flat on the base curve. */
function PlusMinus({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative mt-0.5 block h-6 w-6 shrink-0 rounded-full border transition-colors duration-300 ease-[var(--ease-out)] ${
        open ? 'border-[var(--border-strong)]' : 'border-[var(--border-default)] group-hover:border-[var(--border-strong)]'
      }`}
    >
      <span className="absolute left-1/2 top-1/2 h-px w-2.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
      <span
        className={`absolute left-1/2 top-1/2 h-2.5 w-px -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-500 ease-[var(--ease-out)] motion-reduce:transition-none ${
          open ? 'rotate-90' : 'rotate-0'
        }`}
      />
    </span>
  );
}

export function Faq() {
  const { faq } = siteContent;
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number>(0);
  const baseId = useId();

  return (
    <Section id="faq">
      <Container>
        <SectionHeader label={faq.eyebrow} headline={faq.headline} align="center" />

        <motion.ul {...getRevealProps(reduced, 0.05, 32)} className="mx-auto max-w-[720px]">
          {faq.items.map((item, i) => {
            const open = openIndex === i;
            const buttonId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <li key={item.question} className="border-b border-[var(--border-subtle)] first:border-t">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    className={`group flex min-h-11 w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300 ease-[var(--ease-out)] ${
                      open ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="title-1">{item.question}</span>
                    <PlusMinus open={open} />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
                  <motion.p
                    initial={false}
                    animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : -8 }}
                    transition={reduced ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT }}
                    className="body-3 pb-7 pr-12 text-[var(--text-secondary)]"
                  >
                    {item.answer}
                  </motion.p>
                </div>
              </li>
            );
          })}
        </motion.ul>
      </Container>
    </Section>
  );
}
