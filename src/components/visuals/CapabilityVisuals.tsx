import { motion } from 'framer-motion';
import { Check, Lock, Server, ShieldCheck, Terminal } from 'lucide-react';
import type { CapabilityVisualKey } from '../../data/siteContent';
import { getSpatialTransition, REVEAL_VIEWPORT, useReducedMotion } from '../../hooks/useReducedMotion';

function ItSupportVisual() {
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);
  const checks = [
    { item: 'M365 / Google Workspace & DNS', detail: 'Configured', progress: '100%' },
    { item: 'Laptop MFA & Endpoint Lock', detail: 'Enforced', progress: '100%' },
    { item: 'Automated Off-Site Backups', detail: 'Daily check', progress: '92%' },
  ];

  return (
    <div className="spatial-elevated p-4">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--text-primary)]">
          <ShieldCheck
            className="h-3.5 w-3.5 text-[var(--accent-text)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>Workspace &amp; IT Checklist</span>
        </div>
        <span className="text-[11px] text-[var(--text-secondary)]">Same-day setup</span>
      </div>
      <div className="mt-3 space-y-3">
        {checks.map((row) => (
          <div key={row.item}>
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[var(--text-primary)]">{row.item}</span>
              <span className="font-medium text-[var(--accent-text)]">{row.detail}</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
              <motion.div
                initial={reducedMotion ? { width: row.progress } : { width: '0%' }}
                whileInView={{ width: row.progress }}
                viewport={REVEAL_VIEWPORT}
                transition={spatialTransition}
                className="h-full rounded-full bg-[var(--accent-primary)]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AiWorkflowVisual() {
  const rows = [
    { doc: 'Vendor Invoice PDF', rule: 'Extract fields', status: 'Auto-routed' },
    { doc: 'Internal SOP Search', rule: 'Cited answer', status: 'Private' },
    { doc: 'Edge-Case Exception', rule: 'Low confidence', status: 'Human review' },
  ];

  return (
    <div className="spatial-elevated p-4">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <span className="text-[12px] font-medium text-[var(--text-primary)]">
          Workflow Routing Rules
        </span>
        <span className="text-[11px] text-[var(--text-secondary)]">Human-in-the-loop</span>
      </div>
      <div className="mt-2 divide-y divide-[var(--border-subtle)]">
        {rows.map((row) => (
          <div
            key={row.doc}
            className="flex items-center justify-between gap-3 py-2.5 text-[12px]"
          >
            <span className="truncate font-medium text-[var(--text-primary)]">{row.doc}</span>
            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden text-[var(--text-secondary)] sm:inline">{row.rule}</span>
              <span
                className={
                  row.status === 'Human review'
                    ? 'font-medium text-[var(--accent-text)]'
                    : 'text-[var(--text-primary)]'
                }
              >
                {row.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CustomSoftwareVisual() {
  const lines = [
    { key: 'Website & Client Portal', value: 'Responsive', accent: false },
    { key: 'CRM ↔ Billing Sync', value: 'Automated', accent: false },
    { key: 'Code & Domain Ownership', value: '100% yours', accent: true },
  ];

  return (
    <div className="spatial-elevated p-4">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--text-primary)]">
          <Terminal
            className="h-3.5 w-3.5 text-[var(--text-secondary)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>Web &amp; System Integration</span>
        </div>
        <span className="text-[11px] font-medium text-[var(--accent-text)]">Clean handoff</span>
      </div>
      <div className="mt-3 space-y-2 text-[12px]">
        {lines.map((line) => (
          <div
            key={line.key}
            className="flex items-center justify-between text-[var(--text-secondary)]"
          >
            <span>{line.key}</span>
            {line.accent ? (
              <span className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]">
                <Check
                  className="h-3.5 w-3.5 text-[var(--accent-text)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {line.value}
              </span>
            ) : (
              <span className="font-medium text-[var(--text-primary)]">{line.value}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CloudSecurityVisual() {
  return (
    <div className="spatial-elevated p-4">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <span className="text-[12px] font-medium text-[var(--text-primary)]">
          Cloud &amp; Access Boundary
        </span>
        <span className="text-[11px] text-[var(--text-secondary)]">Your cloud account</span>
      </div>
      <div className="relative mt-4 flex items-center justify-between gap-2">
        <svg
          viewBox="0 0 300 20"
          className="pointer-events-none absolute top-1/2 left-6 right-6 h-5 w-[calc(100%-3rem)] -translate-y-1/2"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="10"
            x2="300"
            y2="10"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
        </svg>

        <div className="spatial-card relative z-10 flex flex-1 flex-col items-center !rounded-[12px] p-2.5">
          <Lock className="h-4 w-4 text-[var(--text-primary)]" strokeWidth={1.5} aria-hidden="true" />
          <span className="mt-1.5 text-[11px] font-medium text-[var(--text-primary)]">
            MFA &amp; SSO
          </span>
        </div>
        <div className="w-3 shrink-0" aria-hidden="true" />
        <div className="spatial-card relative z-10 flex flex-1 flex-col items-center !rounded-[12px] !border-[var(--accent-primary)] p-2.5">
          <Server
            className="h-4 w-4 text-[var(--accent-text)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="mt-1.5 text-[11px] font-medium text-[var(--text-primary)]">
            Cloud Host
          </span>
        </div>
        <div className="w-3 shrink-0" aria-hidden="true" />
        <div className="spatial-card relative z-10 flex flex-1 flex-col items-center !rounded-[12px] p-2.5">
          <Check
            className="h-4 w-4 text-[var(--text-primary)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="mt-1.5 text-[11px] font-medium text-[var(--text-primary)]">
            Backups
          </span>
        </div>
      </div>
    </div>
  );
}

export function CapabilityVisual({ visualKey }: { visualKey: CapabilityVisualKey }) {
  switch (visualKey) {
    case 'it-support':
      return <ItSupportVisual />;
    case 'ai-workflow':
      return <AiWorkflowVisual />;
    case 'custom-software':
      return <CustomSoftwareVisual />;
    case 'cloud-security':
      return <CloudSecurityVisual />;
  }
}
