export type CapabilityVisualKey =
  | 'it-support'
  | 'ai-workflow'
  | 'custom-software'
  | 'cloud-security';

export type WorkflowTabId = 'managed-it' | 'software-web' | 'ai-cloud';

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

export interface MediaAsset {
  src: string;
  alt: string;
  caption?: string;
}

export interface CapabilityItem {
  id: string;
  visualKey: CapabilityVisualKey;
  eyebrow: string;
  title: string;
  summary: string;
  span: 'wide' | 'narrow';
  image: MediaAsset;
  deliverables: readonly string[];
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
  verification: readonly string[];
}

export interface CaseStudyItem {
  id: string;
  sector: string;
  metric: string;
  metricCaption: string;
  title: string;
  summary: string;
  image: MediaAsset;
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
    backdropImage: MediaAsset;
    previewTitle: string;
    tabs: readonly HeroWorkflowTab[];
  };
  manifesto: {
    eyebrow: string;
    headline: string;
    backdropImage: MediaAsset;
    principles: readonly ManifestoPrinciple[];
  };
  capabilities: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    footnote: string;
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
    guaranteeNote: string;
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
    availability: 'Remote-first · Direct engineer access',
    copyrightYear: '2026',
  },
  nav: {
    links: [
      { label: 'Services', href: '#capabilities' },
      { label: 'Approach', href: '#approach' },
      { label: 'Blueprints', href: '#solutions' },
      { label: 'Pricing', href: '#pricing' },
    ],
    ctaLabel: 'Start a request',
    ctaHref: '#contact',
  },
  hero: {
    eyebrow: 'Full-Spectrum IT, Software & Applied AI',
    headline: 'Every IT service. One dependable team.',
    subheadline:
      'From daily IT setup, troubleshooting, and cybersecurity to custom websites, software, and practical AI workflows—we handle any technical need under one roof.',
    primaryCta: { label: 'Tell us what you need', href: '#contact' },
    secondaryCta: { label: 'Explore all services', href: '#capabilities' },
    backdropImage: {
      src: 'https://images.unsplash.com/photo-1765202709666-ac9c49a4bcc5?auto=format&fit=crop&w=1200&q=80',
      alt: 'Modern architectural building with clean geometric glass facade',
    },
    previewTitle: 'vektor-service-desk — architecture overview',
    tabs: [
      {
        id: 'managed-it',
        label: 'Managed IT',
        environment: 'service://workspace-and-support',
        summary:
          'Complete day-to-day IT operations: domains, email, device setup, security hardening, and responsive support.',
        nodes: [
          {
            id: 'onboarding',
            title: 'Accounts & Devices',
            subtitle: 'M365, Google & hardware',
            metricLabel: 'Provision',
            metricValue: 'Same day',
          },
          {
            id: 'network',
            title: 'Network & DNS',
            subtitle: 'Domains, SSL & Wi-Fi',
            metricLabel: 'Coverage',
            metricValue: 'End-to-end',
          },
          {
            id: 'security',
            title: 'Access & Backups',
            subtitle: 'MFA, SSO & recovery',
            metricLabel: 'Policy',
            metricValue: 'Zero-trust',
          },
          {
            id: 'helpdesk',
            title: 'Direct Support',
            subtitle: 'Engineer-led resolution',
            metricLabel: 'First reply',
            metricValue: '< 1 day',
          },
        ],
        metrics: [
          { label: 'Vendor handoffs required', value: '0' },
          { label: 'Account & data ownership', value: '100% yours' },
          { label: 'Minimum task size', value: 'None' },
        ],
      },
      {
        id: 'software-web',
        label: 'Software & Web',
        environment: 'service://apps-and-integrations',
        summary:
          'Company websites, internal dashboards, client portals, and reliable connections between the tools you already pay for.',
        nodes: [
          {
            id: 'spec',
            title: 'Clear Scoping',
            subtitle: 'Plain-English spec & UX',
            metricLabel: 'Clarity',
            metricValue: 'Fixed plan',
          },
          {
            id: 'frontend',
            title: 'Web & Portals',
            subtitle: 'Fast, mobile-ready UI',
            metricLabel: 'Responsive',
            metricValue: 'All screens',
          },
          {
            id: 'sync',
            title: 'Tool Integration',
            subtitle: 'CRM, billing & forms',
            metricLabel: 'Manual copy',
            metricValue: 'Eliminated',
          },
          {
            id: 'hosting',
            title: 'Deploy & Care',
            subtitle: 'Monitoring & updates',
            metricLabel: 'Codebase',
            metricValue: 'Client-owned',
          },
        ],
        metrics: [
          { label: 'Demo cadence', value: 'Weekly' },
          { label: 'Lock-in contracts', value: 'None' },
          { label: 'Documentation', value: 'Included' },
        ],
      },
      {
        id: 'ai-cloud',
        label: 'AI & Cloud',
        environment: 'service://ai-and-cloud-ops',
        summary:
          'Practical AI workflows and cloud infrastructure designed to remove repetitive manual work without risking data privacy.',
        nodes: [
          {
            id: 'audit',
            title: 'Workflow Audit',
            subtitle: 'Spot repetitive bottlenecks',
            metricLabel: 'Focus',
            metricValue: 'High ROI',
          },
          {
            id: 'extract',
            title: 'AI Processing',
            subtitle: 'Docs, search & routing',
            metricLabel: 'Validation',
            metricValue: 'Schema-checked',
          },
          {
            id: 'review',
            title: 'Human Approval',
            subtitle: 'Safe exception handling',
            metricLabel: 'Control',
            metricValue: 'Always on',
          },
          {
            id: 'cloud',
            title: 'Private Cloud',
            subtitle: 'AWS, GCP or Azure setup',
            metricLabel: 'Hosting',
            metricValue: 'Your account',
          },
        ],
        metrics: [
          { label: 'Data privacy boundary', value: 'Private' },
          { label: 'Fallback safeguards', value: 'Built-in' },
          { label: 'Target scope', value: 'Measurable' },
        ],
      },
    ],
  },
  manifesto: {
    eyebrow: 'Why Work With Us',
    headline: 'Direct engineering. Zero layers.',
    backdropImage: {
      src: 'https://images.unsplash.com/photo-1780901852598-7fbff4ca4979?auto=format&fit=crop&w=1200&q=80',
      alt: 'Architectural concrete and glass geometric facade',
    },
    principles: [
      {
        index: '01',
        statement: 'Talk directly to the builder.',
        detail:
          'No sales scripts or account-manager relays. The person scoping your IT issue, website, or AI workflow is the engineer building and supporting it.',
      },
      {
        index: '02',
        statement: 'No IT request is too small—or too broad.',
        detail:
          'Whether you need business email configured, laptops secured, a company website launched, or custom AI automation, one team handles it end to end.',
      },
      {
        index: '03',
        statement: 'You own every account and line of code.',
        detail:
          'Your domains, cloud servers, repositories, and credentials stay registered in your name. You stay with us because the work holds up—never lock-in.',
      },
    ],
  },
  capabilities: {
    eyebrow: 'Services',
    headline: 'Whatever IT problem you have, we handle it.',
    subheadline:
      'Most small businesses and founders end up juggling separate freelancers for IT support, web development, cloud hosting, and automation. We bring every IT discipline together.',
    footnote:
      'Need something specific like DNS cleanup, data migration, office Wi-Fi planning, or fixing a broken script? Reach out—we take on custom and one-off IT tasks too.',
    items: [
      {
        id: 'it-support',
        visualKey: 'it-support',
        eyebrow: '01 · Daily IT & Operations',
        title: 'Managed IT, Devices & Support',
        summary:
          'Reliable day-to-day IT setup and troubleshooting for teams and individuals—email, domains, onboarding, software licensing, and hardware guidance.',
        span: 'wide',
        image: {
          src: 'https://images.unsplash.com/photo-1787425801054-e4c9105248a8?auto=format&fit=crop&w=1200&q=80',
          alt: 'Minimalist geometric concrete grid and recessed architectural windows',
        },
        deliverables: [
          'Google Workspace & Microsoft 365 setup, migrations, and email deliverability (SPF/DKIM/DMARC)',
          'New-hire device provisioning, password managers, and clean offboarding checklists',
          'Domain, DNS, SSL, and office/remote networking troubleshooting',
          'Responsive IT troubleshooting without ticket queues or scripted runarounds',
        ],
        outcomeNote:
          'Designed so founders and operators stop spending evenings fixing broken logins, email issues, or tool permissions.',
      },
      {
        id: 'ai-workflow',
        visualKey: 'ai-workflow',
        eyebrow: '02 · Applied Automation',
        title: 'AI Workflows & Process Automation',
        summary:
          'Practical AI integrations that save real hours—document reading, internal Q&A over company files, and automated routing with human sign-off.',
        span: 'narrow',
        image: {
          src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
          alt: 'Precision macro photography of dark silicon circuit hardware',
        },
        deliverables: [
          'Automated extraction from invoices, PDFs, forms, and customer emails into your tools',
          'Private internal search across company SOPs, PDFs, and help documentation',
          'Drafting and triage assistants for support inboxes and intake queues',
          'Safe fallback rules and human approval steps so automation never acts blindly',
        ],
        outcomeNote:
          'We only automate workflows where AI measurably reduces manual effort—never hype features nobody uses.',
      },
      {
        id: 'custom-software',
        visualKey: 'custom-software',
        eyebrow: '03 · Build & Connect',
        title: 'Websites, Portals & Custom Software',
        summary:
          'Clean company websites, customer portals, internal admin tools, and reliable automations connecting the apps your business runs on.',
        span: 'narrow',
        image: {
          src: 'https://images.unsplash.com/photo-1777013371762-65622f73fe95?auto=format&fit=crop&w=1200&q=80',
          alt: 'Symmetrical steel beams and architectural glass framework',
        },
        deliverables: [
          'Fast, modern, mobile-ready company websites and landing pages',
          'Custom internal dashboards and approval tools replacing messy spreadsheets',
          'Client portals, booking flows, and intake forms integrated with your CRM or billing',
          'API integrations and webhook bridges syncing data cleanly across tools',
        ],
        outcomeNote:
          'Built cleanly with straightforward code and full documentation so any future developer can step right in.',
      },
      {
        id: 'cloud-security',
        visualKey: 'cloud-security',
        eyebrow: '04 · Protect & Advise',
        title: 'Cloud, Cybersecurity & Technical Advisory',
        summary:
          'Practical security hardening, cloud hosting setup, automated backups, and honest second opinions before you buy software or hire vendors.',
        span: 'wide',
        image: {
          src: 'https://images.unsplash.com/photo-1506399558188-acca6f8cbf41?auto=format&fit=crop&w=1200&q=80',
          alt: 'Minimalist data center corridor with clean server racks',
        },
        deliverables: [
          'Cloud setup, cleanup, and cost-controlled migrations (AWS, Google Cloud, Azure, Vercel)',
          'Two-factor authentication, role-based access control, and encrypted backup verification',
          'Security posture checkups covering domains, endpoints, and third-party app permissions',
          'Unbiased build-vs-buy advice and vendor evaluation before signing annual contracts',
        ],
        outcomeNote:
          'Clear, plain-English recommendations tailored to your budget and stage—no unnecessary enterprise bloat.',
      },
    ],
  },
  process: {
    eyebrow: 'Approach',
    headline: 'How we work with you.',
    subheadline:
      'Whether it is a two-day IT fix or a multi-week software build, every request follows a clear, transparent path.',
    phases: [
      {
        number: '01',
        shortTitle: 'Listen & Audit',
        title: 'Understand the Problem & Current Setup',
        duration: 'Day 1–3',
        summary:
          'You show us what is broken, manual, or missing. We inspect your existing accounts, workflows, or codebase and pinpoint the simplest fix.',
        inputs: [
          'A short call or written outline of your IT need',
          'Read-only walkthrough of your tools, domain, or codebase',
          'Any budget or deadline constraints',
        ],
        outputs: [
          'Plain-English diagnosis of what is actually happening',
          'Clear options (quick fix vs. proper long-term build)',
          'Honest recommendation if an off-the-shelf tool is cheaper',
        ],
        blueprintTitle: 'Step 01 Deliverable — Plain-English Assessment',
        blueprintNodes: [
          { label: 'Discovery', spec: 'Review current tools, pain points & access' },
          { label: 'Root Cause', spec: 'Separate symptoms from underlying gaps' },
          { label: 'Clear Options', spec: 'Present scope, cost & timeline upfront' },
        ],
        exitCriteria: 'You approve the exact scope and price before any work starts.',
      },
      {
        number: '02',
        shortTitle: 'Blueprint',
        title: 'Agree on Scope, Access & Safeguards',
        duration: 'Before Build',
        summary:
          'We outline every system we will touch, set up least-privilege access inside your accounts, and verify backups before making changes.',
        inputs: [
          'Approved scope and fixed or milestone quote',
          'Dedicated admin/developer access in your accounts',
          'Confirmation of key stakeholders',
        ],
        outputs: [
          'Checklist of deliverables and acceptance criteria',
          'Verified backup snapshot prior to system changes',
          'Security & privacy boundaries documented',
        ],
        blueprintTitle: 'Step 02 Deliverable — Safe Execution Plan',
        blueprintNodes: [
          { label: 'Own Accounts', spec: 'Everything stays under your billing & login' },
          { label: 'Backup First', spec: 'Snapshot data & DNS before touching prod' },
          { label: 'Milestones', spec: 'Clear checkpoints with zero guesswork' },
        ],
        exitCriteria: 'Clear plan, verified backups, and clean access confirmed.',
      },
      {
        number: '03',
        shortTitle: 'Build & Fix',
        title: 'Hands-On Execution & Weekly Demos',
        duration: 'Delivery',
        summary:
          'We configure, build, integrate, and test in clean increments—sharing working previews early so you never wait weeks to see progress.',
        inputs: [
          'Sample files, brand copy, or test accounts',
          'Quick feedback on staging previews',
          'Edge-case checks with your team',
        ],
        outputs: [
          'Tested configurations, code, or AI pipelines in staging',
          'Mobile, security, and error-handling verification',
          'Short async video or live walkthrough of each update',
        ],
        blueprintTitle: 'Step 03 Deliverable — Verified Working System',
        blueprintNodes: [
          { label: 'Iterative Work', spec: 'Visible progress every few days' },
          { label: 'Edge Testing', spec: 'Verify failures, permissions & mobile views' },
          { label: 'Your Review', spec: 'Sign off in staging before going live' },
        ],
        exitCriteria: 'Everything works reliably in staging and passes your review.',
      },
      {
        number: '04',
        shortTitle: 'Handover',
        title: 'Clean Launch, Documentation & Care',
        duration: 'Go-Live',
        summary:
          'We launch smoothly, hand over clear documentation and credentials, and remain available for one-off follow-ups or ongoing IT support.',
        inputs: [
          'Go-live timing window',
          'List of team members needing access or training',
          'Preference for one-off handover vs. ongoing care',
        ],
        outputs: [
          'Simple how-to guides and credential inventory',
          'Source code, DNS, and cloud access transferred cleanly',
          'Optional ongoing support retainer or on-demand help',
        ],
        blueprintTitle: 'Step 04 Deliverable — Full Ownership Package',
        blueprintNodes: [
          { label: 'Smooth Cutover', spec: 'Zero-surprise launch with rollback ready' },
          { label: 'Clear Docs', spec: 'Written guides anyone on your team can follow' },
          { label: 'Ongoing Option', spec: 'Stay on call only if and when you want' },
        ],
        exitCriteria: 'Your system is live, documented, and 100% under your control.',
      },
    ],
  },
  caseStudies: {
    eyebrow: 'Solution Blueprints',
    headline: 'Honest readiness. Built to solve real problems.',
    subheadline:
      'We are just getting started and do not fabricate client logos or invented case studies. Instead, inspect the exact solution blueprints we are ready to deploy for our founding clients.',
    items: [
      {
        id: 'blueprint-it-foundation',
        sector: 'Blueprint 01 · Startups & Growing Teams',
        metric: 'Day-One',
        metricCaption: 'clean IT foundation',
        title: 'Business IT, Email, Security & Device Setup.',
        summary:
          'Ideal when business tools feel duct-taped together—personal Gmail accounts, inconsistent file sharing, weak passwords, and no reliable backups.',
        image: {
          src: 'https://images.unsplash.com/photo-1787425801054-e4c9105248a8?auto=format&fit=crop&w=1000&q=80',
          alt: 'Structured architectural facade representing clean IT foundations',
        },
        breakdown: {
          challenge:
            'New and growing teams often lose hours to deliverability issues, messy permissions, lost files when someone leaves, and zero visibility into who has access to what.',
          architecture:
            'We set up or clean up Google Workspace or Microsoft 365, lock down domain DNS (SPF, DKIM, DMARC), standardize password management and MFA, organize shared drives with role-based permissions, and enable automated backups.',
          verification: [
            'Company emails land in inboxes rather than spam folders',
            'Clear 15-minute onboarding and offboarding checklist for every hire',
            'Every critical account protected with MFA and verified backups',
          ],
        },
      },
      {
        id: 'blueprint-web-integration',
        sector: 'Blueprint 02 · Any Business or Founder',
        metric: 'All-in-One',
        metricCaption: 'website & connected tools',
        title: 'Custom Website, Client Portal & App Sync.',
        summary:
          'Replace slow templates and manual copy-pasting between website forms, spreadsheets, CRMs, and invoicing tools with one cohesive setup.',
        image: {
          src: 'https://images.unsplash.com/photo-1777013371762-65622f73fe95?auto=format&fit=crop&w=1000&q=80',
          alt: 'Precision steel and glass structural geometry',
        },
        breakdown: {
          challenge:
            'Leads arrive in one inbox, get manually typed into a spreadsheet, then re-entered into billing or project tools—creating slow follow-ups and avoidable errors.',
          architecture:
            'We design and build a fast custom website or internal portal paired with clean API integrations so incoming inquiries, bookings, customer records, and invoices sync automatically.',
          verification: [
            'Fast, accessible site that works cleanly on desktop and mobile',
            'Zero manual re-typing between contact forms, CRM, and billing',
            'Full source code and hosting registered directly in your account',
          ],
        },
      },
      {
        id: 'blueprint-ai-automation',
        sector: 'Blueprint 03 · Operations & Admin Relief',
        metric: 'Practical',
        metricCaption: 'human-checked AI workflows',
        title: 'Document Triage, Knowledge Search & Ops Automation.',
        summary:
          'Eliminate hours spent reading PDFs, answering repeat internal questions, or sorting inbound requests—using private, verifiable AI pipelines.',
        image: {
          src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
          alt: 'Macro silicon hardware circuitry',
        },
        breakdown: {
          challenge:
            'Teams spend hours every week pulling line items out of vendor PDFs, searching across scattered folders for SOP answers, or manually categorizing support emails.',
          architecture:
            'We build focused automation pipelines that parse incoming documents into structured fields, index your internal docs for instant cited answers, and route edge cases to a human review queue.',
          verification: [
            'Clear accuracy checks and confidence thresholds before anything writes to live systems',
            'Your documents stay private—never used to train public AI models',
            'Easy pause or manual override controls built in from day one',
          ],
        },
      },
    ],
  },
  engagement: {
    eyebrow: 'Engagement Models',
    headline: 'Start small. Scale when it makes sense.',
    subheadline:
      'As a new studio, we earn trust through clear scope and fast execution—not bloated retainers. Pick the format that fits your current need.',
    models: [
      {
        id: 'single-task',
        name: 'Single Task or Audit',
        cadence: 'One-off · 1 day to 2 weeks',
        summary:
          'A low-risk way to work together first—solve one specific IT problem, audit your setup, or fix a broken workflow.',
        bestFor: 'First-time clients testing how we work, urgent IT fixes, or security & setup checkups.',
        deliverables: [
          'Clear upfront quote before any work begins',
          'Direct hands-on resolution or written audit roadmap',
          'Zero ongoing obligation or retainer lock-in',
          'Simple summary of everything changed or recommended',
        ],
        ctaLabel: 'Start with a single task',
        interestValue: 'One-Off IT Task or Audit',
      },
      {
        id: 'project-build',
        name: 'Dedicated Project',
        cadence: 'Fixed scope · Milestone-based',
        summary:
          'End-to-end delivery for a new website, custom internal app, cloud migration, or AI automation workflow.',
        bestFor: 'Businesses ready to ship a complete, well-documented technical project.',
        deliverables: [
          'Plain-English specification and milestone plan',
          'Weekly working previews you can test yourself',
          'Deployed cleanly inside your own cloud/hosting accounts',
          'Full handover guide and post-launch support window',
        ],
        ctaLabel: 'Scope a project',
        interestValue: 'Websites, Portals & Custom Software',
      },
      {
        id: 'on-call-partner',
        name: 'On-Call IT Partner',
        cadence: 'Monthly · Cancel anytime',
        summary:
          'Your dedicated IT department and software/AI engineering partner for continuous support, updates, and improvements.',
        bestFor: 'Teams that want one reliable technical partner without hiring full-time IT staff yet.',
        deliverables: [
          'Day-to-day IT support for your team and tools',
          'Proactive security, backup, and hosting maintenance',
          'Monthly hours for new automations or web updates',
          'Direct email/chat access to the engineers who know your stack',
        ],
        ctaLabel: 'Discuss ongoing support',
        interestValue: 'On-Call IT Partner',
      },
    ],
  },
  contact: {
    eyebrow: 'Start a Conversation',
    headline: 'Tell us what you need handled.',
    subheadline:
      'Big build or a single stubborn IT problem—share a quick overview and an engineer will reply directly with honest options.',
    guaranteeNote: 'Direct engineer reply · No sales pressure',
    interestOptions: [
      'Managed IT, Devices & Support',
      'AI Workflows & Process Automation',
      'Websites, Portals & Custom Software',
      'Cloud, Cybersecurity & Technical Advisory',
      'One-Off IT Task or Audit',
      'On-Call IT Partner',
      'General IT Request / Not Sure Yet',
    ],
  },
  footer: {
    tagline: 'Any IT service, custom software, and practical AI—handled under one roof.',
    columns: [
      {
        heading: 'Services',
        links: [
          { label: 'Managed IT & Support', href: '#capabilities' },
          { label: 'AI Workflows', href: '#capabilities' },
          { label: 'Websites & Software', href: '#capabilities' },
          { label: 'Cloud & Security', href: '#capabilities' },
        ],
      },
      {
        heading: 'Studio',
        links: [
          { label: 'Why Work With Us', href: '#manifesto' },
          { label: 'How We Work', href: '#approach' },
          { label: 'Solution Blueprints', href: '#solutions' },
          { label: 'Pricing Models', href: '#pricing' },
        ],
      },
      {
        heading: 'Connect',
        links: [
          { label: 'Start a Request', href: '#contact' },
          { label: 'hello@vektorsystems.com', href: 'mailto:hello@vektorsystems.com' },
        ],
      },
    ],
  },
};
