export type CapabilityVisualKey =
  | 'ai-workflow'
  | 'custom-software'
  | 'cloud-security'
  | 'advisory-audit';

export type WorkflowTabId = 'ai-workflow' | 'system-integration' | 'cloud-ops';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface WorkflowNode {
  id: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
}

export interface WorkflowMetric {
  label: string;
  value: string;
}

export interface HeroWorkflowTab {
  id: WorkflowTabId;
  label: string;
  environment: string;
  summary: string;
  nodes: readonly [WorkflowNode, WorkflowNode, WorkflowNode, WorkflowNode];
  metrics: readonly [WorkflowMetric, WorkflowMetric, WorkflowMetric];
}

export interface ManifestoPrinciple {
  index: string;
  statement: string;
  detail: string;
}

export interface CapabilityItem {
  id: string;
  visualKey: CapabilityVisualKey;
  eyebrow: string;
  title: string;
  summary: string;
  span: 'wide' | 'narrow';
  timeline: string;
  deliverables: readonly string[];
  stack: readonly string[];
  outcomeNote: string;
}

export interface ProcessBlueprintNode {
  label: string;
  spec: string;
}

export interface ProcessPhase {
  number: string;
  shortTitle: string;
  title: string;
  duration: string;
  summary: string;
  inputs: readonly string[];
  outputs: readonly string[];
  blueprintTitle: string;
  blueprintNodes: readonly ProcessBlueprintNode[];
  exitCriteria: string;
}

export interface CaseStudyBreakdown {
  challenge: string;
  architecture: string;
  stack: readonly string[];
  verification: readonly string[];
}

export interface CaseStudyItem {
  id: string;
  sector: string;
  metric: string;
  metricCaption: string;
  title: string;
  summary: string;
  breakdown: CaseStudyBreakdown;
}

export interface EngagementModel {
  id: string;
  name: string;
  cadence: string;
  summary: string;
  bestFor: string;
  deliverables: readonly string[];
  ctaLabel: string;
  interestValue: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly NavLinkItem[];
}

export interface SiteContent {
  brand: {
    name: string;
    email: string;
    responseSla: string;
    availability: string;
    copyrightYear: string;
  };
  nav: {
    links: readonly NavLinkItem[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    previewTitle: string;
    tabs: readonly HeroWorkflowTab[];
  };
  manifesto: {
    eyebrow: string;
    headline: string;
    principles: readonly ManifestoPrinciple[];
  };
  capabilities: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: readonly CapabilityItem[];
  };
  process: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    phases: readonly ProcessPhase[];
  };
  caseStudies: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: readonly CaseStudyItem[];
  };
  engagement: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    models: readonly EngagementModel[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    interestOptions: readonly string[];
  };
  footer: {
    tagline: string;
    columns: readonly FooterColumn[];
  };
}

export const siteContent: SiteContent = {
  brand: {
    name: 'Vektor Systems',
    email: 'hello@vektorsystems.com',
    responseSla: 'Within 1 business day',
    availability: 'Remote-first · North America & Europe hours',
    copyrightYear: '2026',
  },
  nav: {
    links: [
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'Approach', href: '#approach' },
      { label: 'Work', href: '#work' },
      { label: 'Pricing', href: '#pricing' },
    ],
    ctaLabel: 'Start a project',
    ctaHref: '#contact',
  },
  hero: {
    eyebrow: 'Engineering & Applied AI Studio',
    headline: 'Technology that works quietly.',
    subheadline:
      'End-to-end IT architecture, practical AI workflow integration, and custom software built for teams that measure results in hours saved and uptime.',
    primaryCta: { label: 'Schedule a consultation', href: '#contact' },
    secondaryCta: { label: 'Explore capabilities', href: '#capabilities' },
    previewTitle: 'vektor-pipeline-inspector — production',
    tabs: [
      {
        id: 'ai-workflow',
        label: 'AI Workflow',
        environment: 'pipeline://ops-triage-v2',
        summary:
          'Structured extraction and deterministic routing with human review only on low-confidence edge cases.',
        nodes: [
          {
            id: 'ingest',
            title: 'Document Ingest',
            subtitle: 'PDF, EDI & email queue',
            metricLabel: 'Parse',
            metricValue: '120 ms',
          },
          {
            id: 'extract',
            title: 'Schema Extract',
            subtitle: 'Typed JSON validation',
            metricLabel: 'Confidence',
            metricValue: '98.4%',
          },
          {
            id: 'policy',
            title: 'Policy Gate',
            subtitle: 'Deterministic rules check',
            metricLabel: 'Escalation',
            metricValue: '3.1%',
          },
          {
            id: 'erp',
            title: 'ERP Commit',
            subtitle: 'Idempotent ledger write',
            metricLabel: 'Sync',
            metricValue: '42 ms',
          },
        ],
        metrics: [
          { label: 'End-to-end latency', value: '410 ms' },
          { label: 'Auto-resolved volume', value: '96.9%' },
          { label: 'Audit trail coverage', value: '100%' },
        ],
      },
      {
        id: 'system-integration',
        label: 'System Integration',
        environment: 'mesh://core-sync-bus',
        summary:
          'Event-driven synchronization connecting legacy ERPs, billing ledgers, and internal operations portals.',
        nodes: [
          {
            id: 'webhook',
            title: 'Source Events',
            subtitle: 'ERP & CRM change feed',
            metricLabel: 'Throughput',
            metricValue: '1.8k/m',
          },
          {
            id: 'queue',
            title: 'Durable Queue',
            subtitle: 'Dead-letter replay',
            metricLabel: 'Backlog',
            metricValue: '0',
          },
          {
            id: 'transform',
            title: 'Contract Map',
            subtitle: 'Versioned transforms',
            metricLabel: 'Schema err',
            metricValue: '0.00%',
          },
          {
            id: 'portal',
            title: 'Ops Portal',
            subtitle: 'Unified operator view',
            metricLabel: 'Freshness',
            metricValue: '1.1 s',
          },
        ],
        metrics: [
          { label: 'Median delivery', value: '185 ms' },
          { label: 'Failed writes (30d)', value: '0' },
          { label: 'Connected systems', value: '14' },
        ],
      },
      {
        id: 'cloud-ops',
        label: 'Cloud Ops',
        environment: 'infra://prod-us-east',
        summary:
          'Infrastructure as code, zero-trust service boundaries, and continuous telemetry owned inside your cloud account.',
        nodes: [
          {
            id: 'edge',
            title: 'Zero-Trust Edge',
            subtitle: 'mTLS & SSO gateway',
            metricLabel: 'Auth check',
            metricValue: '14 ms',
          },
          {
            id: 'compute',
            title: 'Container Pool',
            subtitle: 'Autoscale worker nodes',
            metricLabel: 'CPU util',
            metricValue: '38%',
          },
          {
            id: 'data',
            title: 'Primary Store',
            subtitle: 'Multi-AZ Postgres + PITR',
            metricLabel: 'Repl lag',
            metricValue: '8 ms',
          },
          {
            id: 'telemetry',
            title: 'Observability',
            subtitle: 'Traces & SLO alerts',
            metricLabel: 'Uptime',
            metricValue: '99.98%',
          },
        ],
        metrics: [
          { label: 'Rolling deploy time', value: '2m 15s' },
          { label: 'Monthly availability', value: '99.98%' },
          { label: 'Recovery point', value: '< 30 s' },
        ],
      },
    ],
  },
  manifesto: {
    eyebrow: 'Operating Principles',
    headline: 'Discipline before automation.',
    principles: [
      {
        index: '01',
        statement: 'Audit before automating.',
        detail:
          'Automation compounds what already exists. We trace bottlenecks, exception rates, and source data quality before writing a single workflow.',
      },
      {
        index: '02',
        statement: 'Own your infrastructure.',
        detail:
          'No black-box SaaS dependencies. Every model router, schema migration, and deployment script runs in your cloud under your version control.',
      },
      {
        index: '03',
        statement: 'Measure real hours saved.',
        detail:
          'We evaluate systems by cycle-time reduction, error elimination, and engineering hours returned to your team—never vanity metrics.',
      },
    ],
  },
  capabilities: {
    eyebrow: 'Capabilities',
    headline: 'Four practices. One engineering standard.',
    subheadline:
      'From internal AI workflows to foundational cloud architecture, each engagement is scoped to ship cleanly and hold up under production load.',
    items: [
      {
        id: 'ai-workflow',
        visualKey: 'ai-workflow',
        eyebrow: '01 · Applied AI',
        title: 'AI Workflow Integration',
        summary:
          'Custom document extraction, private knowledge retrieval, and deterministic tool-calling pipelines embedded into your existing stack.',
        span: 'wide',
        timeline: '4–8 weeks to production',
        deliverables: [
          'Workflow evaluation dataset and accuracy benchmarks before launch',
          'Schema-enforced extraction and routing services with confidence thresholds',
          'Internal semantic search across SOPs, tickets, and engineering docs',
          'Human-in-the-loop review queue for low-confidence exceptions',
        ],
        stack: ['Python', 'TypeScript', 'PostgreSQL + pgvector', 'Temporal', 'Structured LLM APIs'],
        outcomeNote:
          'Designed with strict fallback logic so model latency or provider outages never halt core operations.',
      },
      {
        id: 'custom-software',
        visualKey: 'custom-software',
        eyebrow: '02 · Product & Internal Systems',
        title: 'Custom Software & Web Engineering',
        summary:
          'Fast internal operations consoles, customer portals, and strongly typed APIs built to replace fragile spreadsheets.',
        span: 'narrow',
        timeline: '6–12 weeks per release milestone',
        deliverables: [
          'Role-based internal operations dashboards and approval workflows',
          'Customer-facing portals with SSO and granular audit logging',
          'Idempotent REST and webhook integrations across ERP, CRM, and billing',
          'Automated integration test suite and CI/CD release pipeline',
        ],
        stack: ['React', 'TypeScript', 'Node.js', 'Go', 'PostgreSQL'],
        outcomeNote:
          'Clean modular codebases your internal engineers can read, extend, and maintain from day one.',
      },
      {
        id: 'cloud-security',
        visualKey: 'cloud-security',
        eyebrow: '03 · Infrastructure',
        title: 'Cloud, Data & Security',
        summary:
          'Zero-trust network boundaries, declarative infrastructure, and resilient data pipelines engineered for predictable scaling.',
        span: 'narrow',
        timeline: '3–8 weeks',
        deliverables: [
          'Terraform infrastructure-as-code repositories with isolated environments',
          'Zero-trust private networking, secrets management, and IAM least-privilege',
          'Multi-AZ database migrations with verified point-in-time recovery drills',
          'OpenTelemetry tracing, SLO dashboards, and actionable paging rules',
        ],
        stack: ['AWS / GCP', 'Terraform', 'Docker', 'PostgreSQL', 'OpenTelemetry'],
        outcomeNote:
          'Every environment is reproducible from code, eliminating undocumented server configuration drift.',
      },
      {
        id: 'advisory-audit',
        visualKey: 'advisory-audit',
        eyebrow: '04 · Technical Leadership',
        title: 'Technical Advisory & Audits',
        summary:
          'Objective architecture reviews, build-vs-buy evaluations, and AI readiness audits grounded in unit economics.',
        span: 'wide',
        timeline: '2 weeks fixed scope',
        deliverables: [
          'Written architecture assessment covering reliability, latency, and security gaps',
          'Build-vs-buy cost model comparing custom engineering against off-the-shelf vendors',
          'Prioritized 90-day remediation and automation roadmap',
          'Executive briefing with founders, CTO, and operations leads',
        ],
        stack: ['Architecture RFCs', 'Cloud Spend Telemetry', 'Security Posture Review', 'Vendor Matrix'],
        outcomeNote:
          'Clear recommendations you can execute with our team or hand directly to your existing engineers.',
      },
    ],
  },
  process: {
    eyebrow: 'Approach',
    headline: 'How we deliver.',
    subheadline:
      'A structured four-stage engineering cadence that eliminates surprises between discovery and production handover.',
    phases: [
      {
        number: '01',
        shortTitle: 'Audit',
        title: 'Operational Audit & Bottleneck Mapping',
        duration: 'Week 1–2',
        summary:
          'We shadow operators, inspect existing schemas and logs, and quantify where manual work or brittle scripts actually cost time.',
        inputs: [
          'Current system diagrams & repository access',
          'Sample operational payloads & exception logs',
          '30-minute operator interviews per workflow',
        ],
        outputs: [
          'Measured baseline (cycle time, error rate, cost)',
          'Data readiness and security boundary checklist',
          'Ranked automation & architecture opportunities',
        ],
        blueprintTitle: 'Phase 01 Artifact — Baseline Telemetry Matrix',
        blueprintNodes: [
          { label: 'Workflow Trace', spec: 'Map every manual handoff & API call' },
          { label: 'Failure Taxonomy', spec: 'Classify top 5 exception causes' },
          { label: 'ROI Threshold', spec: 'Confirm >4x engineering payback' },
        ],
        exitCriteria: 'Signed-off scope with quantified target metrics before build begins.',
      },
      {
        number: '02',
        shortTitle: 'Architect',
        title: 'System Blueprint & Data Contracts',
        duration: 'Week 2–3',
        summary:
          'We lock down API schemas, security boundaries, fallback paths, and evaluation harnesses before writing production feature code.',
        inputs: [
          'Approved Phase 01 baseline and target KPIs',
          'Identity provider & compliance constraints',
          'Target cloud account & deployment policy',
        ],
        outputs: [
          'Architecture Decision Records (ADRs) & sequence diagrams',
          'Versioned JSON / SQL schemas and API contracts',
          'Golden evaluation dataset for AI accuracy verification',
        ],
        blueprintTitle: 'Phase 02 Artifact — Reference Architecture Spec',
        blueprintNodes: [
          { label: 'Data Contracts', spec: 'Strict TypeScript & Zod / Pydantic types' },
          { label: 'Failure Isolation', spec: 'Idempotent retries + human fallback' },
          { label: 'Infra Blueprint', spec: 'Terraform modules & least-privilege IAM' },
        ],
        exitCriteria: 'Architecture RFC reviewed and approved by your technical stakeholders.',
      },
      {
        number: '03',
        shortTitle: 'Build & Integrate',
        title: 'Iterative Shipping & Shadow Validation',
        duration: 'Week 4–9',
        summary:
          'We build in weekly vertical slices, running new pipelines in shadow mode against live traffic to verify accuracy before cutover.',
        inputs: [
          'Staging credentials & anonymized production samples',
          'Weekly 30-minute engineering sync & demo',
          'Automated CI evaluation gates',
        ],
        outputs: [
          'Tested services deployed into your staging & prod accounts',
          'Shadow-mode accuracy vs. human baseline report',
          'Real-time latency, cost, and error telemetry',
        ],
        blueprintTitle: 'Phase 03 Artifact — Shadow-Mode Verification Gate',
        blueprintNodes: [
          { label: 'Vertical Slices', spec: 'Weekly deployable milestones in staging' },
          { label: 'Shadow Compare', spec: 'Automated diff vs. operator baseline' },
          { label: 'Load & Fault Test', spec: 'Verify graceful degradation under timeouts' },
        ],
        exitCriteria: 'Shadow accuracy and latency pass agreed thresholds across 7 consecutive days.',
      },
      {
        number: '04',
        shortTitle: 'Handover & Scale',
        title: 'Documentation, Runbooks & Enablement',
        duration: 'Final Week',
        summary:
          'We transfer full ownership—runbooks, alerting playbooks, and architecture walkthroughs—so your team runs the system confidently.',
        inputs: [
          'Production cutover checklist',
          'On-call & escalation roster',
          'Internal engineering team onboarding session',
        ],
        outputs: [
          'Complete system runbooks & incident playbooks',
          'Recorded architecture walkthroughs & repo docs',
          'Optional 30-day post-launch hypercare or retainer transition',
        ],
        blueprintTitle: 'Phase 04 Artifact — Production Ownership Package',
        blueprintNodes: [
          { label: 'Runbooks', spec: 'Step-by-step recovery & rollback procedures' },
          { label: 'SLO Alerts', spec: 'Actionable thresholds with zero alert noise' },
          { label: 'Team Handover', spec: 'Live pairing with your internal engineers' },
        ],
        exitCriteria: 'Your team can deploy, monitor, and roll back independently.',
      },
    ],
  },
  caseStudies: {
    eyebrow: 'Selected Impact',
    headline: 'Measured in production.',
    subheadline:
      'Representative engagements across logistics, healthcare operations, and financial infrastructure.',
    items: [
      {
        id: 'logistics-triage',
        sector: 'Regional Logistics · 420 Employees',
        metric: '64%',
        metricCaption: 'faster freight document triage',
        title: 'Automated customs & bill-of-lading intake.',
        summary:
          'Replaced manual PDF data entry across 18,000 monthly shipments with a schema-validated extraction pipeline and exception queue. Dispatchers now review only flagged discrepancies.',
        breakdown: {
          challenge:
            'Operations coordinators spent 3.5 hours daily re-keying inconsistent carrier PDFs and commercial invoices into a legacy TMS, causing late dispatch penalties.',
          architecture:
            'Built an event-driven ingestion worker that classifies incoming attachments, extracts structured line items with confidence scoring, cross-checks HS codes against Postgres reference tables, and routes <95% confidence fields to a keyboard-first review UI.',
          stack: ['Python', 'FastAPI', 'PostgreSQL', 'Temporal', 'React', 'AWS S3 / SQS'],
          verification: [
            '64% reduction in median document-to-dispatch cycle time',
            '99.1% field-level accuracy verified against 2,000 historical audits',
            'Zero unlogged writes via idempotent TMS ledger transactions',
          ],
        },
      },
      {
        id: 'clinic-scheduling',
        sector: 'Outpatient Healthcare · 11 Clinics',
        metric: '14 hrs/wk',
        metricCaption: 'returned per care coordinator',
        title: 'Referral intake & scheduling automation.',
        summary:
          'Unified fragmented fax, EHR inbox, and payer-eligibility checks into a single clinical triage workflow. Patient intake wait times dropped while preserving strict human sign-off.',
        breakdown: {
          challenge:
            'Coordinators switched across four disconnected portals to verify referral completeness and insurance eligibility before booking specialist appointments.',
          architecture:
            'Deployed a private VPC intake service that structures referral packets, queries payer eligibility APIs asynchronously, and surfaces pre-populated booking drafts inside an audited internal console.',
          stack: ['TypeScript', 'Node.js', 'React', 'PostgreSQL', 'Private VPC / mTLS'],
          verification: [
            '14 hours per week saved per coordinator across 11 clinic sites',
            'Zero PHI stored outside the client-owned encrypted VPC boundary',
            '41% fewer incomplete-referral reschedules within 60 days',
          ],
        },
      },
      {
        id: 'fintech-cloud',
        sector: 'B2B Treasury Platform · Series B',
        metric: '99.98%',
        metricCaption: 'sustained API availability',
        title: 'Zero-downtime cloud & ledger modernization.',
        summary:
          'Consolidated fragile single-region scripts into declarative multi-AZ infrastructure with automated failover and end-to-end tracing. Cut cloud spend by 28% in the process.',
        breakdown: {
          challenge:
            'Rapid customer growth exposed database connection exhaustion, manual deployment regressions, and blind spots during settlement peaks.',
          architecture:
            'Migrated workloads onto Terraform-managed container clusters with PgBouncer connection pooling, read-replica isolation for reporting queries, and OpenTelemetry SLO alerting.',
          stack: ['Terraform', 'AWS ECS', 'PostgreSQL Multi-AZ', 'Go', 'OpenTelemetry'],
          verification: [
            '99.98% measured API uptime across the following two quarters',
            '28% monthly AWS compute and RDS cost reduction via right-sizing',
            'Deployment rollback time reduced from 45 minutes to 90 seconds',
          ],
        },
      },
    ],
  },
  engagement: {
    eyebrow: 'Engagement Models',
    headline: 'Clear scope. Predictable cadence.',
    subheadline:
      'Start with a focused diagnostic or partner directly on delivery. No opaque retainers or bloated discovery retainers.',
    models: [
      {
        id: 'diagnostic-sprint',
        name: 'Diagnostic Sprint',
        cadence: '2 weeks · Fixed scope',
        summary:
          'A sharp technical audit of your workflows, codebase, or cloud posture before committing to a larger build.',
        bestFor: 'Teams evaluating AI feasibility, architecture bottlenecks, or build-vs-buy decisions.',
        deliverables: [
          'System & workflow bottleneck audit',
          'Target architecture blueprint & data contracts',
          'Costed 90-day implementation roadmap',
          'Executive readout with engineering leadership',
        ],
        ctaLabel: 'Book a Diagnostic Sprint',
        interestValue: 'Diagnostic Sprint (2 weeks)',
      },
      {
        id: 'dedicated-build',
        name: 'Dedicated Build',
        cadence: 'Project-based · 4–12 weeks',
        summary:
          'End-to-end engineering of a defined AI pipeline, internal application, or cloud modernization milestone.',
        bestFor: 'Companies ready to ship a high-impact production system on a fixed milestone schedule.',
        deliverables: [
          'Weekly working builds in your staging environment',
          'Automated test & AI accuracy evaluation suite',
          'Production deployment in your cloud account',
          'Full runbooks, docs, and team handover',
        ],
        ctaLabel: 'Scope a Dedicated Build',
        interestValue: 'Dedicated Build (Project-based)',
      },
      {
        id: 'embedded-partner',
        name: 'Embedded Partner',
        cadence: 'Monthly retainer',
        summary:
          'Senior systems and AI engineers working alongside your internal team to continuously ship, refine, and scale.',
        bestFor: 'Growing organizations needing ongoing architecture stewardship and rapid iteration.',
        deliverables: [
          'Dedicated senior engineering capacity each month',
          'Continuous model evaluation & cost tuning',
          'Architecture reviews & infrastructure reliability',
          'Direct Slack / issue-tracker collaboration',
        ],
        ctaLabel: 'Discuss Embedded Partnership',
        interestValue: 'Embedded Partner (Monthly retainer)',
      },
    ],
  },
  contact: {
    eyebrow: 'Start a Project',
    headline: 'Tell us what needs to work better.',
    subheadline:
      'Share a brief outline of your current system, operational bottleneck, or timeline. You will hear directly from a principal engineer.',
    interestOptions: [
      'AI Workflow Integration',
      'Custom Software & Web Engineering',
      'Cloud, Data & Security',
      'Technical Advisory & Audits',
      'Diagnostic Sprint (2 weeks)',
      'Dedicated Build (Project-based)',
      'Embedded Partner (Monthly retainer)',
    ],
  },
  footer: {
    tagline: 'Practical AI, custom software, and resilient infrastructure.',
    columns: [
      {
        heading: 'Capabilities',
        links: [
          { label: 'AI Workflow Integration', href: '#capabilities' },
          { label: 'Custom Software', href: '#capabilities' },
          { label: 'Cloud & Security', href: '#capabilities' },
          { label: 'Technical Audits', href: '#capabilities' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'Operating Principles', href: '#manifesto' },
          { label: 'How We Deliver', href: '#approach' },
          { label: 'Selected Impact', href: '#work' },
          { label: 'Engagement Models', href: '#pricing' },
        ],
      },
      {
        heading: 'Connect',
        links: [
          { label: 'Start a Project', href: '#contact' },
          { label: 'hello@vektorsystems.com', href: 'mailto:hello@vektorsystems.com' },
        ],
      },
    ],
  },
};
