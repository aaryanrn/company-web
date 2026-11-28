import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { siteContent, type CaseStudyItem } from '../data/siteContent';
import { getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

export function CaseStudies() {
  const [activeStudy, setActiveStudy] = useState<CaseStudyItem | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section id="work" className="bg-white py-24 md:py-36">
      <Container variant="bento">
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader
            eyebrow={siteContent.caseStudies.eyebrow}
            headline={siteContent.caseStudies.headline}
            subheadline={siteContent.caseStudies.subheadline}
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {siteContent.caseStudies.items.map((study, idx) => (
            <motion.article
              key={study.id}
              {...getRevealProps(reducedMotion, idx * 0.06)}
              className="flex flex-col justify-between rounded-[24px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] p-7 sm:p-8"
            >
              <div>
                <p className="text-[12px] font-medium text-[#6E6E73]">{study.sector}</p>

                <div className="mt-6 border-b border-[rgba(0,0,0,0.08)] pb-6">
                  <p className="display-heading tabular-metric text-[44px] sm:text-[52px] text-[#1D1D1F]">
                    {study.metric}
                  </p>
                  <p className="mt-1.5 text-[14px] font-medium text-[#6E6E73]">
                    {study.metricCaption}
                  </p>
                </div>

                <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                  {study.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.55] text-[#6E6E73]">
                  {study.summary}
                </p>
              </div>

              <div className="mt-8">
                <Button
                  variant="text"
                  size="sm"
                  withChevron
                  onClick={() => setActiveStudy(study)}
                >
                  Technical breakdown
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
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-[14px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] px-4 py-3.5">
              <p className="display-heading tabular-metric text-[32px] text-[#1D1D1F]">
                {activeStudy.metric}
              </p>
              <p className="text-[14px] font-medium text-[#6E6E73]">
                {activeStudy.metricCaption}
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#1D1D1F]">Operational Challenge</h4>
              <p className="mt-1.5 text-[14px] leading-[1.5] text-[#6E6E73]">
                {activeStudy.breakdown.challenge}
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#1D1D1F]">Implemented Architecture</h4>
              <p className="mt-1.5 text-[14px] leading-[1.5] text-[#6E6E73]">
                {activeStudy.breakdown.architecture}
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#1D1D1F]">Verified Outcomes</h4>
              <ul className="mt-2 space-y-1.5">
                {activeStudy.breakdown.verification.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#1D1D1F]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0066CC]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#1D1D1F]">Production Stack</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {activeStudy.breakdown.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-1">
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
