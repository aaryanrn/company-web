import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { siteContent, type CaseStudyItem } from '../data/siteContent';
import { getRevealProps, getSpatialTransition, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

export function CaseStudies() {
  const [activeStudy, setActiveStudy] = useState<CaseStudyItem | null>(null);
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);

  return (
    <section id="solutions" className="spatial-band py-24 md:py-32">
      <Container variant="bento">
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader
            eyebrow={siteContent.caseStudies.eyebrow}
            headline={siteContent.caseStudies.headline}
            subheadline={siteContent.caseStudies.subheadline}
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
          {siteContent.caseStudies.items.map((study, idx) => (
            <motion.article
              key={study.id}
              {...getRevealProps(reducedMotion, idx * 0.08)}
              whileHover={reducedMotion ? undefined : { scale: 1.012, y: -2 }}
              transition={spatialTransition}
              className="spatial-card group flex flex-col justify-between overflow-hidden p-6 sm:p-8 transition-colors duration-200 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="mb-5 h-44 w-full overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <img
                    src={study.image.src}
                    alt={study.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <p className="text-[12px] font-medium text-[var(--text-secondary)]">
                  {study.sector}
                </p>

                <div className="mt-4 border-b border-[var(--border-subtle)] pb-5">
                  <p className="display-heading tabular-metric text-[36px] sm:text-[42px] text-[var(--text-primary)]">
                    {study.metric}
                  </p>
                  <p className="mt-1.5 text-[14px] font-medium text-[var(--text-secondary)]">
                    {study.metricCaption}
                  </p>
                </div>

                <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {study.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.55] text-[var(--text-secondary)]">
                  {study.summary}
                </p>
              </div>

              <div className="mt-7">
                <Button
                  variant="text"
                  size="sm"
                  withChevron
                  onClick={() => setActiveStudy(study)}
                >
                  Inspect blueprint
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>

      <Modal
        isOpen={activeStudy !== null}
        onClose={() => setActiveStudy(null)}
        eyebrow={activeStudy?.sector}
        title={activeStudy?.title ?? ''}
      >
        {activeStudy && (
          <div className="space-y-5">
            <div className="spatial-elevated flex flex-wrap items-baseline justify-between gap-2 px-4 py-3.5">
              <p className="display-heading tabular-metric text-[32px] text-[var(--text-primary)]">
                {activeStudy.metric}
              </p>
              <p className="text-[14px] font-medium text-[var(--text-secondary)]">
                {activeStudy.metricCaption}
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[var(--text-primary)]">
                Common Bottleneck
              </h4>
              <p className="mt-1.5 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
                {activeStudy.breakdown.challenge}
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[var(--text-primary)]">
                How We Solve It
              </h4>
              <p className="mt-1.5 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
                {activeStudy.breakdown.architecture}
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[var(--text-primary)]">
                What You Walk Away With
              </h4>
              <ul className="mt-2.5 space-y-2">
                {activeStudy.breakdown.verification.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[var(--text-primary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="secondary" size="md" onClick={() => setActiveStudy(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
