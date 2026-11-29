/**
 * Single source of truth for all site copy.
 * Tone: plain English a busy owner would say out loud. No buzzwords.
 * Rule: no invented clients, metrics or testimonials. Demos are labelled as demos.
 */

export type ServiceVisualKey = 'it-support' | 'custom-software' | 'ai-workflow' | 'cloud-security';

export type TrustIconKey = 'clock' | 'reply' | 'person' | 'key' | 'shield' | 'milestone';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface PainPoint {
  title: string;
  body: string;
  stat?: { value: string; caption: string; source: string };
}

export interface ServicePillar {
  id: string;
  visualKey: ServiceVisualKey;
  eyebrow: string;
  title: string;
  summary: string;
  items: readonly string[];
  interestValue: string;
}

export interface ChatMessage {
  from: 'visitor' | 'bot';
  text: string;
}

export interface SpeedMetric {
  label: string;
  before: string;
  after: string;
}

export interface WorkflowStep {
  app: string;
  action: string;
  ms: number;
}

export interface HelpdeskTicket {
  id: string;
  subject: string;
  minutes: number;
}

export interface ManagedDevice {
  name: string;
  owner: string;
}

export interface BackupJob {
  name: string;
  time: string;
}

export interface ProcessStep {
  when: string;
  title: string;
  body: string;
  youGet: string;
}

export interface TrustItem {
  icon: TrustIconKey;
  title: string;
  body: string;
}

export interface EngagementModel {
  id: string;
  name: string;
  cadence: string;
  summary: string;
  bestFor: string;
  includes: readonly string[];
  ctaLabel: string;
  interestValue: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly NavLinkItem[];
}

export interface SiteContent {
  brand: {
    name: string;
    shortName: string;
    email: string;
    replyTime: string;
    location: string;
    copyrightYear: string;
  };
  nav: {
    links: readonly NavLinkItem[];
    cta: Cta;
  };
  hero: {
    eyebrow: string;
    headlineLines: readonly string[];
    subheadline: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    badges: readonly string[];
    scrollHint: string;
    /** Labels for the interactive hero model. */
    scene: {
      label: string;
      before: string;
      after: string;
      pause: string;
      play: string;
    };
  };
  toolStrip: {
    label: string;
    tools: readonly string[];
  };
  tagline: {
    /** Word by word reveal statement (skill B11). Each entry is one line. */
    lines: readonly string[];
  };
  pain: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: readonly PainPoint[];
  };
  services: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    footnote: string;
    pillars: readonly ServicePillar[];
  };
  watchItWork: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    demoLabel: string;
    /** Tiny caption under every demo card. */
    demoTag: string;
    cta: { prompt: string; label: string };
    helpdesk: {
      title: string;
      tickets: readonly HelpdeskTicket[];
      devices: readonly ManagedDevice[];
      caption: string;
    };
    backups: {
      title: string;
      mfaBefore: number;
      mfaAfter: number;
      users: number;
      jobs: readonly BackupJob[];
      caption: string;
    };
    chat: {
      title: string;
      businessName: string;
      messages: readonly ChatMessage[];
      bookedLabel: string;
      caption: string;
    };
    speed: {
      title: string;
      storeName: string;
      scoreBefore: number;
      scoreAfter: number;
      metrics: readonly SpeedMetric[];
      caption: string;
    };
    workflow: {
      title: string;
      trigger: string;
      steps: readonly WorkflowStep[];
      caption: string;
    };
  };
  process: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    cta: { prompt: string; label: string };
    steps: readonly ProcessStep[];
  };
  trust: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: readonly TrustItem[];
    clocksTitle: string;
    clocks: readonly { city: string; timeZone: string; isUs?: boolean }[];
  };
  engagement: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    pricingNote: string;
    models: readonly EngagementModel[];
    founding: { title: string; body: string };
  };
  faq: {
    eyebrow: string;
    headline: string;
    /** Short mono note beside the questions. */
    note: string;
    cta: { prompt: string; label: string; href: string };
    items: readonly FaqItem[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    /**
     * TODO(owner): set your Cal.com link, e.g. "vektor-systems/intro".
     * While empty, the section shows a styled fallback instead of the embed.
     */
    calLink: string;
    calTitle: string;
    calFallback: string;
    formTitle: string;
    interestOptions: readonly string[];
    promises: readonly string[];
    successTitle: string;
    successBody: string;
  };
  footer: {
    tagline: string;
    columns: readonly FooterColumn[];
    legal: string;
    legalLinks: readonly NavLinkItem[];
    bigLine: string;
  };
}

export const siteContent: SiteContent = {
  brand: {
    name: 'Vektor Systems',
    shortName: 'Vektor',
    email: 'hello@vektorsystems.com',
    replyTime: 'within 4 business hours',
    location: 'Remote team · working your hours',
    copyrightYear: '2026',
  },

  nav: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Why us', href: '#trust' },
      { label: 'How it works', href: '#process' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Book a call', href: '#contact' },
  },

  hero: {
    eyebrow: 'IT, software & AI for small businesses',
    headlineLines: ['Stop fixing tech', 'Start running', 'your business'],
    subheadline: 'Senior engineers sort your IT, website and automations in days, not months. Fixed quote before we start.',
    primaryCta: { label: 'Book your free 20 minute call', href: '#contact' },
    secondaryCta: { label: 'See what we fix', href: '#services' },
    badges: ['Reply within 4 business hours', 'You own the code & accounts', 'Pay per milestone'],
    scrollHint: 'Scroll',
    scene: {
      label: 'Your tools as a network. Drag, or use the arrow keys, to turn it.',
      before: 'Before',
      after: 'After',
      pause: 'Pause animation',
      play: 'Play animation',
    },
  },

  toolStrip: {
    label: 'We work in the tools you already use',
    tools: [
      'Google Workspace',
      'Microsoft 365',
      'Shopify',
      'WordPress',
      'AWS',
      'Cloudflare',
      'n8n',
      'Make',
      'Zapier',
      'OpenAI',
      'Anthropic',
      'Stripe',
      'HubSpot',
      'Vercel',
    ],
  },

  tagline: {
    lines: ['You don’t need more software.', 'You need what you have to work.'],
  },

  pain: {
    eyebrow: 'Where it breaks',
    headline: 'Small tech problems cost real time.',
    subheadline: 'A few hours and a few sales, every week.',
    items: [
      {
        title: 'A slow site loses sales',
        body: 'Buyers leave before the page loads.',
        stat: {
          value: '3×',
          caption: 'Pages that load in 1 second convert about 3× better than pages that take 5.',
          source: 'Portent',
        },
      },
      {
        title: 'Leads go cold',
        body: 'They book with whoever answers first.',
        stat: {
          value: '7×',
          caption: 'Replying within an hour makes you about 7× likelier to win the lead.',
          source: 'Harvard Business Review',
        },
      },
      {
        title: 'Manual busywork',
        body: 'Copying orders, chasing invoices, retyping emails.',
      },
      {
        title: 'Nobody owns the IT',
        body: 'Shared passwords, untested backups, forgotten renewals.',
      },
    ],
  },

  services: {
    eyebrow: 'What we do',
    headline: 'One team for the whole stack.',
    subheadline: 'Four areas. If yours isn’t here, ask anyway.',
    footnote: 'Not sure where you fit? That’s what the first call is for.',
    pillars: [
      {
        id: 'it',
        visualKey: 'it-support',
        eyebrow: 'Everyday IT',
        title: 'Email, devices and accounts that just work.',
        summary: 'Set up properly once, then looked after.',
        items: ['Google Workspace & Microsoft 365', 'Domains & email delivery', 'Laptop & phone setup', 'Remote help desk'],
        interestValue: 'Everyday IT & support',
      },
      {
        id: 'web',
        visualKey: 'custom-software',
        eyebrow: 'Websites & software',
        title: 'Fast sites. Software that fits how you work.',
        summary: 'From a slow store to an internal tool your team likes.',
        items: ['Shopify & WordPress speed fixes', 'New websites', 'Internal tools & dashboards', 'MVPs'],
        interestValue: 'Website or software',
      },
      {
        id: 'ai',
        visualKey: 'ai-workflow',
        eyebrow: 'AI & automation',
        title: 'Chat that books. Workflows that do the busywork.',
        summary: 'Automation first, AI where it pays off.',
        items: ['AI chat that answers & books', 'n8n, Make & Zapier workflows', 'Order, invoice & CRM sync', 'Inbox triage'],
        interestValue: 'AI or automation',
      },
      {
        id: 'cloud',
        visualKey: 'cloud-security',
        eyebrow: 'Cloud & security',
        title: 'Backups that restore. Access you control.',
        summary: 'The basics that stop a bad day becoming a bad month.',
        items: ['MFA & password management', 'Tested backups', 'AWS, Cloudflare & hosting', 'Monitoring'],
        interestValue: 'Cloud & security',
      },
    ],
  },

  watchItWork: {
    eyebrow: 'See it work',
    headline: 'Watch it run.',
    subheadline: 'Demo builds we made to test our own work.',
    demoLabel: 'Demo build, not a client result',
    demoTag: 'Demo data',
    cta: { prompt: 'Want this for your business?', label: 'Book a 20 minute call' },
    helpdesk: {
      title: 'Help desk',
      tickets: [
        { id: '#2141', subject: 'Email not syncing on phone', minutes: 14 },
        { id: '#2142', subject: 'New starter laptop', minutes: 38 },
        { id: '#2143', subject: 'Shared drive access', minutes: 6 },
        { id: '#2144', subject: 'Printer offline', minutes: 21 },
      ],
      devices: [
        { name: 'MacBook Air', owner: 'Sarah' },
        { name: 'iPhone 15', owner: 'Tom' },
        { name: 'ThinkPad X1', owner: 'Front desk' },
      ],
      caption: 'Tickets closed and devices kept up to date.',
    },
    backups: {
      title: 'Backups and access',
      mfaBefore: 5,
      mfaAfter: 12,
      users: 12,
      jobs: [
        { name: 'Google Workspace', time: '02:00' },
        { name: 'Shopify store', time: '02:30' },
        { name: 'Accounts folder', time: '03:00' },
      ],
      caption: 'Every login protected. Every backup checked.',
    },
    chat: {
      title: 'AI front desk',
      businessName: 'Harbour Dental (demo)',
      messages: [
        { from: 'visitor', text: 'Do you do teeth whitening? How much?' },
        { from: 'bot', text: 'Yes. Whitening starts from £295 and takes about an hour. Want to book?' },
        { from: 'visitor', text: 'Anything on Saturday?' },
        { from: 'bot', text: 'Saturday has 10:30 or 2:15. Which works?' },
        { from: 'visitor', text: '10:30 please' },
        { from: 'bot', text: 'Booked for Sat 10:30. Confirmation sent.' },
      ],
      bookedLabel: 'Booked · Sat 10:30',
      caption: 'Answers from your price list and books into your calendar.',
    },
    speed: {
      title: 'Store speed fix',
      storeName: 'demo-store.myshopify.com',
      scoreBefore: 38,
      scoreAfter: 92,
      metrics: [
        { label: 'Largest paint', before: '4.8s', after: '1.6s' },
        { label: 'Page weight', before: '6.2 MB', after: '1.4 MB' },
        { label: 'Third party scripts', before: '23', after: '7' },
      ],
      caption: 'Mobile Lighthouse score on a test store.',
    },
    workflow: {
      title: 'Order workflow',
      trigger: 'New Shopify order',
      steps: [
        { app: 'Shopify', action: 'Order #1042 received', ms: 0 },
        { app: 'Sheets', action: 'Stock updated', ms: 420 },
        { app: 'Xero', action: 'Invoice drafted', ms: 910 },
        { app: 'Slack', action: 'Team notified', ms: 1180 },
        { app: 'Gmail', action: 'Thank you email sent', ms: 1460 },
      ],
      caption: 'Five manual steps, done in about 1.5 seconds.',
    },
  },

  process: {
    eyebrow: 'How it works',
    headline: 'Four steps. No surprises.',
    subheadline: 'You always know what’s happening and what it costs.',
    cta: { prompt: 'Step one takes 20 minutes.', label: 'Book the call' },
    steps: [
      { when: 'Day 1', title: 'A 20 minute call', body: 'Tell us what’s broken or what you want built.', youGet: 'An honest view on fit' },
      { when: 'Day 2', title: 'A fixed quote', body: 'Scope, timeline and price in plain English.', youGet: 'One page plan' },
      { when: 'Weekly', title: 'Build and demo', body: 'Something you can click every week.', youGet: 'Direct line to the engineer' },
      { when: 'Handover', title: 'Everything in your name', body: 'Code, accounts and a recorded walkthrough.', youGet: 'Docs and logins' },
    ],
  },

  trust: {
    eyebrow: 'Why us',
    headline: 'What you can count on.',
    subheadline: '',
    clocksTitle: '',
    clocks: [],
    items: [
      { icon: 'clock', title: 'Your working hours', body: 'Calls scheduled around you.' },
      { icon: 'reply', title: 'Fast replies', body: 'Within 4 business hours.' },
      { icon: 'person', title: 'One engineer', body: 'You talk to the person doing the work.' },
      { icon: 'key', title: 'You own everything', body: 'Code and accounts in your name from day one.' },
      { icon: 'shield', title: 'NDA first', body: 'Minimum access, removed at handover.' },
      { icon: 'milestone', title: 'Pay per milestone', body: 'Only for work you’ve approved.' },
    ],
  },

  engagement: {
    eyebrow: 'Ways to work',
    headline: 'Three ways to work together.',
    subheadline: 'Every job gets a fixed written quote after a short call.',
    pricingNote: 'Fixed quote after a 20 minute call',
    models: [
      {
        id: 'project',
        name: 'Project',
        cadence: 'One clear job',
        summary: 'A fixed scope with a start and an end.',
        bestFor: 'You know what needs doing',
        includes: ['Fixed quote', 'Weekly demos', 'Full handover'],
        ctaLabel: 'Discuss a project',
        interestValue: 'A single project',
      },
      {
        id: 'care',
        name: 'Monthly care',
        cadence: 'Cancel anytime',
        summary: 'We look after your IT, site and automations.',
        bestFor: 'You want it off your plate',
        includes: ['Updates & backups', 'Help desk', 'Small fixes included'],
        ctaLabel: 'Talk about care',
        interestValue: 'Monthly care plan',
        featured: true,
      },
      {
        id: 'dedicated',
        name: 'Dedicated engineer',
        cadence: 'Part time or full time',
        summary: 'A senior engineer on your team.',
        bestFor: 'You have steady work',
        includes: ['Fixed monthly hours', 'Your tools & process', 'Pause with notice'],
        ctaLabel: 'Ask about availability',
        interestValue: 'A dedicated engineer',
      },
    ],
    founding: {
      title: 'Founding clients',
      body: 'Our first five clients get a reduced rate in exchange for an honest review.',
    },
  },

  faq: {
    eyebrow: 'Questions',
    headline: 'Common questions.',
    note: 'Anything else, ask us on the call.',
    cta: { prompt: 'Still unsure?', label: 'Book a call', href: '#contact' },
    items: [
      {
        question: 'You’re a new team. Why trust you?',
        answer: 'The engineers aren’t new, the company is. So the risk stays with us: NDA, fixed quote, payment per milestone, everything in your name. If the first milestone isn’t what we agreed, you don’t pay for it.',
      },
      {
        question: 'How do you price work?',
        answer: 'After a short call we send a fixed price with milestones. Scope changes are agreed in writing first.',
      },
      {
        question: 'When can we talk?',
        answer: 'During your working day. We schedule calls around you.',
      },
      {
        question: 'Who owns the code and accounts?',
        answer: 'You do, from day one. Our access can be switched off at any time.',
      },
      {
        question: 'Can you work with our current developer?',
        answer: 'Yes. We’re happy to slot in alongside them.',
      },
      {
        question: 'What if something breaks after handover?',
        answer: 'Every project includes a fix window. After that, a care plan or just message us.',
      },
    ],
  },

  contact: {
    eyebrow: 'Let’s talk',
    headline: 'Tell us what’s broken.',
    subheadline: 'Book a time or send a note. You’ll talk to an engineer.',
    calLink: '',
    calTitle: 'Book a 20 minute call',
    calFallback: 'Pick a day and we’ll confirm a time by email.',
    formTitle: 'Or send a note',
    interestOptions: [
      'Everyday IT & support',
      'Website or software',
      'AI or automation',
      'Cloud & security',
      'A single project',
      'Monthly care plan',
      'A dedicated engineer',
      'Not sure yet',
    ],
    promises: ['No sales pitch', 'Reply within 4 business hours', 'NDA on request'],
    successTitle: 'Got it. Thank you.',
    successBody: 'An engineer will reply within 4 business hours.',
  },

  footer: {
    tagline: 'IT, software and AI for small businesses.',
    columns: [
      {
        heading: 'Services',
        links: [
          { label: 'Everyday IT', href: '#services' },
          { label: 'Websites & software', href: '#services' },
          { label: 'AI & automation', href: '#services' },
          { label: 'Cloud & security', href: '#services' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'How it works', href: '#process' },
          { label: 'Why us', href: '#trust' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Book a call', href: '#contact' },
        ],
      },
    ],
    legal: 'Demo builds on this site are labelled.',
    legalLinks: [
      { label: 'Privacy', href: '/privacy.html' },
      { label: 'Terms', href: '/terms.html' },
    ],
    bigLine: 'Something broken? Let’s talk.',
  },
};
