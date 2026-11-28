import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { getSpatialTransition, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';

export function ProcessShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);

  const activePhase = siteContent.process.phases[activeIndex];

  return (
    <section
      id="approach"
      className="border-y border-[var(--border-subtle)] bg-transparent py-24 md:py-32"
    >
      <Container variant="editorial">
        <SectionHeader
          eyebrow={siteContent.process.eyebrow}
          headline={siteContent.process.headline}
          subheadline={siteContent.process.subheadline}
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Phase Selector Column */}
          <div
            role="tablist"
            aria-label="Delivery phases"
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {siteContent.process.phases.map((phase, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.button
                  key={phase.number}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`process-blueprint-${phase.number}`}
                  id={`process-tab-${phase.number}`}
                  onClick={() => setActiveIndex(idx)}
                  whileHover={reducedMotion ? undefined : { scale: 1.015 }}
                  transition={spatialTransition}
                  className={`relative z-10 flex w-full items-start justify-between gap-4 rounded-[20px] border p-5 text-left transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="process-active-tab"
                      transition={spatialTransition}
                      className="spatial-card absolute inset-0 -z-10 !rounded-[20px]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <span
                      className={`text-[13px] font-semibold tabular-metric transition-colors duration-200 ${
                        isSelected
                          ? 'text-[var(--accent-text)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {phase.number}
                    </span>
                    <div>
                      <p className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                        {phase.shortTitle}
                      </p>
                      <p className="mt-0.5 text-[14px] text-[var(--text-secondary)]">
                        {phase.title}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-[12px] font-medium text-[var(--text-secondary)] tabular-metric">
                    {phase.duration}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Technical Blueprint Floating Window */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.number}
                id={`process-blueprint-${activePhase.number}`}
                role="tabpanel"
                aria-labelledby={`process-tab-${activePhase.number}`}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={spatialTransition}
                className="spatial-card p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-5">
                  <div>
                    <p className="text-[12px] font-semibold text-[var(--accent-text)] tabular-metric">
                      Phase {activePhase.number} · {activePhase.duration}
                    </p>
                    <h3 className="display-heading mt-1 text-[22px] sm:text-[26px] text-[var(--text-primary)]">
                      {activePhase.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-[16px] leading-[1.55] text-[var(--text-secondary)]">
                  {activePhase.summary}
                </p>

                {/* Blueprint Schematic Tile */}
                <div className="spatial-elevated mt-6 p-5">
                  <p className="text-[12px] font-semibold tracking-[0.01em] text-[var(--text-primary)]">
                    {activePhase.blueprintTitle}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {activePhase.blueprintNodes.map((node, nodeIdx) => (
                      <div
                        key={node.label}
                        className="spatial-card relative !rounded-[12px] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium text-[var(--text-secondary)] tabular-metric">
                            Step {nodeIdx + 1}
                          </span>
                          {nodeIdx < activePhase.blueprintNodes.length - 1 && (
                            <ArrowRight
                              className="hidden h-3.5 w-3.5 text-[var(--text-secondary)] sm:block"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p className="mt-2 text-[14px] font-semibold text-[var(--text-primary)]">
                          {node.label}
                        </p>
                        <p className="mt-1 text-[12px] leading-[1.45] text-[var(--text-secondary)]">
                          {node.spec}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inputs / Outputs */}
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-[12px] font-semibold tracking-[0.01em] text-[var(--text-secondary)]">
                      Inputs Required
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {activePhase.inputs.map((input) => (
                        <li
                          key={input}
                          className="text-[14px] leading-[1.45] text-[var(--text-primary)]"
                        >
                          · {input}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[12px] font-semibold tracking-[0.01em] text-[var(--text-secondary)]">
                      Concrete Outputs
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {activePhase.outputs.map((output) => (
                        <li
                          key={output}
                          className="text-[14px] leading-[1.45] text-[var(--text-primary)]"
                        >
                          · {output}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="text-[14px] text-[var(--text-primary)]">
                    <span className="font-semibold">Exit Gate:</span>{' '}
                    <span className="text-[var(--text-secondary)]">{activePhase.exitCriteria}</span>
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
