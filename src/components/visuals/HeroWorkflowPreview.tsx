import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, Database, ShieldCheck, Workflow } from 'lucide-react';
import { siteContent, type WorkflowTabId } from '../../data/siteContent';
import { getSpatialTransition, useReducedMotion } from '../../hooks/useReducedMotion';

const NODE_ICONS = [Workflow, Cpu, ShieldCheck, Database] as const;

export function HeroWorkflowPreview() {
  const [activeTabId, setActiveTabId] = useState<WorkflowTabId>('managed-it');
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);

  const activeTab =
    siteContent.hero.tabs.find((tab) => tab.id === activeTabId) ?? siteContent.hero.tabs[0];

  const handleSelectTab = (tabId: WorkflowTabId): void => {
    setActiveTabId(tabId);
    setActiveNodeIndex(0);
  };

  return (
    <div className="spatial-card relative z-10 w-full p-2 sm:p-3">
      <div className="spatial-elevated overflow-hidden">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span className="text-[12px] font-medium tracking-[0.01em] text-[var(--text-secondary)] tabular-metric">
              {siteContent.hero.previewTitle}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Workflow architecture views"
            className="spatial-band flex w-full flex-nowrap items-center justify-between gap-1 rounded-full border border-[var(--border-subtle)] p-1 sm:w-auto sm:justify-start"
          >
            {siteContent.hero.tabs.map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`workflow-panel-${tab.id}`}
                  id={`workflow-tab-${tab.id}`}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`relative z-10 whitespace-nowrap rounded-full px-2 py-1 text-center text-[10.5px] font-medium transition-colors duration-200 cursor-pointer sm:px-3 sm:text-[12px] ${
                    isSelected
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-tab-pill"
                      transition={spatialTransition}
                      className="spatial-card absolute inset-0 -z-10 !rounded-full"
                      aria-hidden="true"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Pipeline Canvas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            id={`workflow-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`workflow-tab-${activeTab.id}`}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={spatialTransition}
            className="p-5 sm:p-7"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[12px] font-medium text-[var(--accent-text)] tabular-metric">
                  {activeTab.environment}
                </p>
                <p className="mt-1 text-[15px] text-[var(--text-secondary)]">{activeTab.summary}</p>
              </div>
              <div className="spatial-card inline-flex items-center gap-1.5 self-start !rounded-full px-3 py-1 text-[12px] font-medium text-[var(--text-primary)] sm:self-center">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[var(--accent-text)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Service Blueprint</span>
              </div>
            </div>

            {/* Node-to-node schematic */}
            <div className="relative mt-7">
              <svg
                viewBox="0 0 960 40"
                className="pointer-events-none absolute top-[38px] left-0 hidden h-10 w-full lg:block"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line
                  x1="80"
                  y1="20"
                  x2="880"
                  y2="20"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {activeTab.nodes.map((node, idx) => {
                  const Icon = NODE_ICONS[idx];
                  const isActiveNode = idx === activeNodeIndex;
                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeIndex(idx)}
                      whileHover={reducedMotion ? undefined : { scale: 1.015 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                      transition={spatialTransition}
                      className={`relative flex flex-col justify-between rounded-[16px] border p-4 text-left transition-colors duration-200 cursor-pointer ${
                        isActiveNode
                          ? 'border-[var(--accent-primary)] bg-[var(--bg-card)] shadow-[var(--shadow-card)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-[10px] border transition-colors duration-200 ${
                            isActiveNode
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-subtle)] text-[var(--accent-text)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                          }`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <span
                          className={`text-[11px] font-semibold tabular-metric transition-colors duration-200 ${
                            isActiveNode
                              ? 'text-[var(--accent-text)]'
                              : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="mt-4">
                        <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                          {node.title}
                        </h3>
                        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                          {node.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                        <span className="text-[12px] text-[var(--text-secondary)]">
                          {node.metricLabel}
                        </span>
                        <span className="text-[13px] font-semibold text-[var(--text-primary)] tabular-metric">
                          {node.metricValue}
                        </span>
                      </div>

                      {idx < activeTab.nodes.length - 1 && (
                        <ArrowRight
                          className="absolute top-1/2 -right-3 hidden h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)] lg:hidden"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Tabular Metrics Bar */}
            <div className="spatial-band mt-6 grid grid-cols-1 gap-4 rounded-[16px] border border-[var(--border-subtle)] px-6 py-4 sm:grid-cols-3">
              {activeTab.metrics.map((metric) => (
                <div key={metric.label} className="flex items-baseline justify-between sm:block">
                  <p className="text-[12px] text-[var(--text-secondary)]">{metric.label}</p>
                  <p className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] tabular-metric">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
