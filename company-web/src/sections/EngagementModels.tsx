import { motion } from 'framer-motion';
import { Check } from '@phosphor-icons/react';
import { siteContent } from '../data/siteContent';
import { getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';
import { Container, Section } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

export interface EngagementModelsProps {
  onSelectInterest: (value: string) => void;
}

/**
 * Three quiet cards side by side. The featured plan is the only one with an accent border,
 * and its CTA is the only accent button in the section.
 */
export function EngagementModels({ onSelectInterest }: EngagementModelsProps) {
  const { engagement } = siteContent;
  const reduced = useReducedMotion();

  return (
    <Section id="ways">
      <Container>
        <SectionHeader label={engagement.eyebrow} headline={engagement.headline} subheadline={engagement.subheadline} />

        <ul className="grid gap-4 md:gap-6 lg:grid-cols-3">
          {engagement.models.map((model, i) => {
            const featured = Boolean(model.featured);
            return (
              <motion.li
                key={model.id}
                {...getRevealProps(reduced, i * 0.08, 32)}
                className={`flex flex-col rounded-2xl border bg-[var(--bg-card)] p-8 md:p-10 ${
                  featured ? 'border-[var(--accent)]' : 'border-[var(--border-default)]'
                }`}
              >
                <h3 className="heading-5 text-[var(--text-primary)]">{model.name}</h3>
                <p className="caption-2 mt-1 text-[var(--text-tertiary)]">{model.cadence}</p>
                <p className="body-3 mt-6 text-[var(--text-secondary)]">{model.summary}</p>

                <ul className="mt-8 flex flex-col gap-3">
                  {model.includes.map((inc) => (
                    <li key={inc} className="body-6 flex items-center gap-3 text-[var(--text-primary)]">
                      <Check aria-hidden="true" weight="bold" className="h-4 w-4 shrink-0 text-[var(--text-tertiary)]" />
                      {inc}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-10">
                  <Button
                    href="#contact"
                    variant={featured ? 'primary' : 'secondary'}
                    withArrow
                    className="w-full"
                    onClick={() => onSelectInterest(model.interestValue)}
                  >
                    {model.ctaLabel}
                  </Button>
                </div>
              </motion.li>
            );
          })}
        </ul>

        <motion.p
          {...getRevealProps(reduced, 0.1, 16)}
          className="body-6 mt-10 text-center text-[var(--text-tertiary)]"
        >
          <span className="text-[var(--text-secondary)]">{engagement.founding.title}.</span> {engagement.founding.body}
        </motion.p>
      </Container>
    </Section>
  );
}
