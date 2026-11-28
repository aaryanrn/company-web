import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { getRevealProps, getSpatialTransition, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

export interface EngagementModelsProps {
  onSelectModel: (interestValue: string) => void;
}

export function EngagementModels({ onSelectModel }: EngagementModelsProps) {
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);

  return (
    <section
      id="pricing"
      className="border-t border-[var(--border-subtle)] bg-transparent py-24 md:py-32"
    >
      <Container variant="bento">
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader
            eyebrow={siteContent.engagement.eyebrow}
            headline={siteContent.engagement.headline}
            subheadline={siteContent.engagement.subheadline}
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
          {siteContent.engagement.models.map((model, idx) => (
            <motion.article
              key={model.id}
              {...getRevealProps(reducedMotion, idx * 0.08)}
              whileHover={reducedMotion ? undefined : { scale: 1.02, y: -4 }}
              transition={spatialTransition}
              className="spatial-card flex flex-col justify-between p-6 sm:p-8 transition-colors duration-200 hover:border-[var(--border-strong)]"
            >
              <div>
                <p className="text-[12px] font-medium text-[var(--text-secondary)] tabular-metric">
                  {model.cadence}
                </p>

                <h3 className="display-heading mt-3 text-[26px] sm:text-[30px] text-[var(--text-primary)]">
                  {model.name}
                </h3>

                <p className="mt-3 text-[16px] leading-[1.5] text-[var(--text-secondary)]">
                  {model.summary}
                </p>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                  <p className="text-[12px] font-semibold text-[var(--text-primary)]">Best for</p>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
                    {model.bestFor}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                  {model.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[var(--text-primary)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Button
                  href="#contact"
                  variant={idx === 1 ? 'primary' : 'secondary'}
                  size="md"
                  className="w-full"
                  onClick={() => onSelectModel(model.interestValue)}
                >
                  {model.ctaLabel}
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
