import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { APPLE_EASE, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';

export function ProcessShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const activePhase = siteContent.process.phases[activeIndex];

  return (
    <section
      id="approach"
      className="border-y border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] py-24 md:py-36"
    >
      <Container variant="editorial">
        <SectionHeader
          eyebrow={siteContent.process.eyebrow}
          headline={siteContent.process.headline}
          subheadline={siteContent.process.subheadline}
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Phase Selector Column */}
          <div
            role="tablist"
            aria-label="Delivery phases"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {siteContent.process.phases.map((phase, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={phase.number}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`process-blueprint-${phase.number}`}
                  id={`process-tab-${phase.number}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-start justify-between gap-4 rounded-[20px] border p-5 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[rgba(0,0,0,0.14)] bg-white'
                      : 'border-[rgba(0,0,0,0.06)] bg-white/50 hover:bg-white/80'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`text-[13px] font-semibold tabular-metric transition-colors ${
                        isSelected ? 'text-[#0066CC]' : 'text-[#6E6E73]'
                      }`}
                    >
                      {phase.number}
                    </span>
                    <div>
                      <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                        {phase.shortTitle}
                      </p>
                      <p className="mt-0.5 text-[14px] text-[#6E6E73]">{phase.title}</p>
                    </div>
                  </div>

                  <span className="shrink-0 text-[12px] font-medium text-[#6E6E73] tabular-metric">
                    {phase.duration}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Technical Blueprint Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.number}
                id={`process-blueprint-${activePhase.number}`}
                role="tabpanel"
                aria-labelledby={`process-tab-${activePhase.number}`}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.28, ease: APPLE_EASE }}
                className="rounded-[24px] border border-[rgba(0,0,0,0.08)] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(0,0,0,0.08)] pb-5">
                  <div>
                    <p className="text-[12px] font-medium text-[#0066CC] tabular-metric">
                      Phase {activePhase.number} · {activePhase.duration}
                    </p>
                    <h3 className="display-heading mt-1 text-[22px] sm:text-[26px] text-[#1D1D1F]">
                      {activePhase.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-[16px] leading-[1.55] text-[#6E6E73]">
                  {activePhase.summary}
                </p>

                {/* Blueprint Schematic Card */}
                <div className="mt-6 rounded-[18px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] p-5">
                  <p className="text-[12px] font-semibold tracking-[0.01em] text-[#1D1D1F]">
                    {activePhase.blueprintTitle}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {activePhase.blueprintNodes.map((node, nodeIdx) => (
                      <div
                        key={node.label}
                        className="relative rounded-[14px] border border-[rgba(0,0,0,0.08)] bg-white p-3.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium text-[#6E6E73] tabular-metric">
                            Step {nodeIdx + 1}
                          </span>
                          {nodeIdx < activePhase.blueprintNodes.length - 1 && (
                            <ArrowRight
                              className="hidden h-3.5 w-3.5 text-[#6E6E73] sm:block"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p className="mt-2 text-[14px] font-semibold text-[#1D1D1F]">
                          {node.label}
                        </p>
                        <p className="mt-1 text-[12px] leading-[1.45] text-[#6E6E73]">
                          {node.spec}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inputs / Outputs */}
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-[12px] font-semibold tracking-[0.01em] text-[#6E6E73]">
                      Inputs Required
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {activePhase.inputs.map((input) => (
                        <li key={input} className="text-[14px] leading-[1.45] text-[#1D1D1F]">
                          · {input}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[12px] font-semibold tracking-[0.01em] text-[#6E6E73]">
                      Concrete Outputs
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {activePhase.outputs.map((output) => (
                        <li key={output} className="text-[14px] leading-[1.45] text-[#1D1D1F]">
                          · {output}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-2.5 border-t border-[rgba(0,0,0,0.08)] pt-4">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0066CC]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="text-[14px] text-[#1D1D1F]">
                    <span className="font-semibold">Exit Gate:</span>{' '}
                    <span className="text-[#6E6E73]">{activePhase.exitCriteria}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
