import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, Database, ShieldCheck, Workflow } from 'lucide-react';
import { siteContent, type WorkflowTabId } from '../../data/siteContent';
import { APPLE_EASE, useReducedMotion } from '../../hooks/useReducedMotion';

const NODE_ICONS = [Workflow, Cpu, ShieldCheck, Database] as const;

export function HeroWorkflowPreview() {
  const [activeTabId, setActiveTabId] = useState<WorkflowTabId>('ai-workflow');
  const reducedMotion = useReducedMotion();

  const activeTab =
    siteContent.hero.tabs.find((tab) => tab.id === activeTabId) ?? siteContent.hero.tabs[0];

  return (
    <div className="mx-auto mt-14 w-full max-w-[1040px] rounded-[24px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] p-2 sm:p-3">
      <div className="overflow-hidden rounded-[18px] border border-[rgba(0,0,0,0.08)] bg-white">
        {/* Minimal macOS-style window header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(0,0,0,0.08)] bg-[#F5F5F7]/70 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D2D2D7]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D2D2D7]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D2D2D7]" />
          </div>

          <span className="hidden text-[12px] font-medium text-[#6E6E73] sm:inline tabular-metric">
            {siteContent.hero.previewTitle}
          </span>

          {/* Segmented Tab Switcher */}
          <div
            role="tablist"
            aria-label="Workflow architecture views"
            className="flex w-full flex-nowrap items-center justify-between gap-1 rounded-full border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] p-1 sm:w-auto sm:justify-start"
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
                  onClick={() => setActiveTabId(tab.id)}
                  className={`whitespace-nowrap rounded-full px-2 py-1 text-center text-[11px] font-medium transition-all duration-200 cursor-pointer sm:px-3 sm:text-[12px] ${
                    isSelected
                      ? 'bg-white text-[#1D1D1F] shadow-xs'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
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
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.25, ease: APPLE_EASE }}
            className="p-5 sm:p-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[12px] font-medium text-[#0066CC] tabular-metric">
                  {activeTab.environment}
                </p>
                <p className="mt-1 text-[15px] text-[#6E6E73]">{activeTab.summary}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F] sm:self-center">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0066CC]" strokeWidth={1.5} />
                <span>Verified</span>
              </div>
            </div>

            {/* Node-to-node schematic */}
            <div className="relative mt-7">
              {/* Desktop horizontal SVG bus behind cards */}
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
                  stroke="rgba(0,0,0,0.10)"
                  strokeWidth="1.5"
                />
                {!reducedMotion && (
                  <motion.line
                    x1="80"
                    y1="20"
                    x2="880"
                    y2="20"
                    stroke="#0066CC"
                    strokeWidth="1.5"
                    strokeDasharray="36 900"
                    initial={{ strokeDashoffset: 36 }}
                    animate={{ strokeDashoffset: -900 }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                )}
              </svg>

              <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {activeTab.nodes.map((node, idx) => {
                  const Icon = NODE_ICONS[idx];
                  return (
                    <div
                      key={node.id}
                      className="relative flex flex-col justify-between rounded-[16px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] p-4 text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[rgba(0,0,0,0.08)] bg-white text-[#1D1D1F]">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </div>
                        <span className="text-[11px] font-medium text-[#6E6E73] tabular-metric">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="mt-4">
                        <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                          {node.title}
                        </h3>
                        <p className="mt-0.5 text-[13px] text-[#6E6E73]">{node.subtitle}</p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[rgba(0,0,0,0.08)] pt-3">
                        <span className="text-[12px] text-[#6E6E73]">{node.metricLabel}</span>
                        <span className="text-[13px] font-semibold text-[#1D1D1F] tabular-metric">
                          {node.metricValue}
                        </span>
                      </div>

                      {idx < activeTab.nodes.length - 1 && (
                        <ArrowRight
                          className="absolute top-1/2 -right-3 hidden h-4 w-4 -translate-y-1/2 text-[#6E6E73] lg:hidden"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Tabular Metrics Bar */}
            <div className="mt-6 grid grid-cols-1 gap-4 rounded-[16px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7]/60 px-5 py-4 sm:grid-cols-3">
              {activeTab.metrics.map((metric) => (
                <div key={metric.label} className="flex items-baseline justify-between sm:block">
                  <p className="text-[12px] text-[#6E6E73]">{metric.label}</p>
                  <p className="mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] tabular-metric">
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
