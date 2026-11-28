import { Check, Lock, Server, Terminal } from 'lucide-react';
import type { CapabilityVisualKey } from '../../data/siteContent';

function AiWorkflowVisual() {
  const rows = [
    { doc: 'Invoice #4082 · Freight', confidence: '99.2%', status: 'Committed' },
    { doc: 'Customs BOL · Carrier 14', confidence: '98.7%', status: 'Committed' },
    { doc: 'Rate Addendum · Exception', confidence: '91.4%', status: 'Review queue' },
  ];

  return (
    <div className="rounded-[16px] border border-[rgba(0,0,0,0.08)] bg-white p-4">
      <div className="flex items-center justify-between border-b border-[rgba(0,0,0,0.08)] pb-2.5">
        <span className="text-[12px] font-medium text-[#1D1D1F]">Extraction Queue</span>
        <span className="text-[11px] text-[#6E6E73] tabular-metric">Threshold 95.0%</span>
      </div>
      <div className="mt-2 divide-y divide-[rgba(0,0,0,0.06)]">
        {rows.map((row) => (
          <div
            key={row.doc}
            className="flex items-center justify-between gap-3 py-2.5 text-[12px]"
          >
            <span className="truncate font-medium text-[#1D1D1F]">{row.doc}</span>
            <div className="flex shrink-0 items-center gap-3 tabular-metric">
              <span className="text-[#6E6E73]">{row.confidence}</span>
              <span
                className={
                  row.status === 'Review queue'
                    ? 'font-medium text-[#0066CC]'
                    : 'text-[#1D1D1F]'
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
  return (
    <div className="rounded-[16px] border border-[rgba(0,0,0,0.08)] bg-white p-4">
      <div className="flex items-center justify-between border-b border-[rgba(0,0,0,0.08)] pb-2.5">
        <div className="flex items-center gap-2 text-[12px] font-medium text-[#1D1D1F]">
          <Terminal className="h-3.5 w-3.5 text-[#6E6E73]" strokeWidth={1.5} />
          <span>POST /v1/ledger/reconcile</span>
        </div>
        <span className="text-[11px] font-medium text-[#0066CC] tabular-metric">200 OK · 38ms</span>
      </div>
      <div className="mt-3 space-y-2 text-[12px]">
        <div className="flex items-center justify-between text-[#6E6E73]">
          <span>Idempotency-Key</span>
          <span className="font-medium text-[#1D1D1F] tabular-metric">verified</span>
        </div>
        <div className="flex items-center justify-between text-[#6E6E73]">
          <span>Schema validation</span>
          <span className="font-medium text-[#1D1D1F]">strict-json</span>
        </div>
        <div className="flex items-center justify-between text-[#6E6E73]">
          <span>Audit event written</span>
          <span className="inline-flex items-center gap-1 font-medium text-[#1D1D1F]">
            <Check className="h-3.5 w-3.5 text-[#0066CC]" strokeWidth={1.5} />
            true
          </span>
        </div>
      </div>
    </div>
  );
}

function CloudSecurityVisual() {
  return (
    <div className="rounded-[16px] border border-[rgba(0,0,0,0.08)] bg-white p-4">
      <div className="flex items-center justify-between border-b border-[rgba(0,0,0,0.08)] pb-2.5">
        <span className="text-[12px] font-medium text-[#1D1D1F]">Zero-Trust Boundary</span>
        <span className="text-[11px] text-[#6E6E73] tabular-metric">Multi-AZ</span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex flex-1 flex-col items-center rounded-[12px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] p-2.5">
          <Lock className="h-4 w-4 text-[#1D1D1F]" strokeWidth={1.5} />
          <span className="mt-1.5 text-[11px] font-medium text-[#1D1D1F]">SSO Edge</span>
        </div>
        <div className="h-px w-4 bg-[rgba(0,0,0,0.2)]" aria-hidden="true" />
        <div className="flex flex-1 flex-col items-center rounded-[12px] border border-[#0066CC]/30 bg-[#F5F5F7] p-2.5">
          <Server className="h-4 w-4 text-[#0066CC]" strokeWidth={1.5} />
          <span className="mt-1.5 text-[11px] font-medium text-[#1D1D1F]">Private VPC</span>
        </div>
        <div className="h-px w-4 bg-[rgba(0,0,0,0.2)]" aria-hidden="true" />
        <div className="flex flex-1 flex-col items-center rounded-[12px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] p-2.5">
          <Check className="h-4 w-4 text-[#1D1D1F]" strokeWidth={1.5} />
          <span className="mt-1.5 text-[11px] font-medium text-[#1D1D1F]">PITR Store</span>
        </div>
      </div>
    </div>
  );
}

function AdvisoryAuditVisual() {
  const checks = [
    { label: 'Service Reliability & Failover', score: '94 / 100', width: '94%' },
    { label: 'Cloud Unit Economics', score: '28% savings', width: '76%' },
    { label: 'AI Readiness & Data Hygiene', score: '88 / 100', width: '88%' },
  ];

  return (
    <div className="rounded-[16px] border border-[rgba(0,0,0,0.08)] bg-white p-4">
      <div className="flex items-center justify-between border-b border-[rgba(0,0,0,0.08)] pb-2.5">
        <span className="text-[12px] font-medium text-[#1D1D1F]">Architecture Diagnostic</span>
        <span className="text-[11px] text-[#6E6E73]">2-Week Output</span>
      </div>
      <div className="mt-3 space-y-3">
        {checks.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[#1D1D1F]">{item.label}</span>
              <span className="font-medium text-[#6E6E73] tabular-metric">{item.score}</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F5F5F7]">
              <div
                className="h-full rounded-full bg-[#1D1D1F]"
                style={{ width: item.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CapabilityVisual({ visualKey }: { visualKey: CapabilityVisualKey }) {
  switch (visualKey) {
    case 'ai-workflow':
      return <AiWorkflowVisual />;
    case 'custom-software':
      return <CustomSoftwareVisual />;
    case 'cloud-security':
      return <CloudSecurityVisual />;
    case 'advisory-audit':
      return <AdvisoryAuditVisual />;
  }
}
