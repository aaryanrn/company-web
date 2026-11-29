import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, SlackLogo } from '@phosphor-icons/react';
import { siGooglesheets, siShopify, siXero } from 'simple-icons';
import { EASE_OUT } from '../../hooks/useReducedMotion';
import { CountUp } from './CountUp';
import { useTicker } from './useTicker';

/*
 * The four "live" panels inside the Vektor console. All numbers are demo values (captioned under
 * the window). Accent is spent on one key metric per panel; everything else is ink and status colours.
 */

interface PanelProps {
  reduced: boolean;
}

function PanelHeader({ title, meta, metric }: { title: string; meta: string; metric: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="title-3 truncate text-[var(--text-primary)]">{title}</p>
        <p className="caption-5 mt-1 truncate text-[var(--text-tertiary)]">{meta}</p>
      </div>
      <div className="shrink-0 text-right">{metric}</div>
    </div>
  );
}

function StatusPill({ resolved }: { resolved: boolean }) {
  return (
    <span className="relative inline-flex h-6 w-[84px] shrink-0 items-center justify-end">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={resolved ? 'r' : 'o'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="caption-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[var(--text-secondary)]"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: resolved ? 'var(--status-success)' : 'var(--status-warn)' }}
          />
          {resolved ? 'Resolved' : 'Open'}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const TICKETS = [
  { id: '1287', title: 'Shared drive not syncing', team: 'Front office' },
  { id: '1288', title: 'New starter laptop setup', team: 'Operations' },
  { id: '1289', title: 'Email bouncing to supplier', team: 'Accounts' },
  { id: '1290', title: 'Wifi drops in meeting room', team: 'Studio' },
  { id: '1291', title: 'Printer offline', team: 'Reception' },
] as const;

export function SupportPanel({ reduced }: PanelProps) {
  const step = useTicker(TICKETS.length, 560, reduced, 500);
  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        title="Support inbox"
        meta="Median first reply 14 min"
        metric={
          <p className="caption-5 text-[var(--text-tertiary)]">
            <span className="mono title-1 block text-[var(--accent-text)]">{7 + step}</span>
            resolved this week
          </p>
        }
      />
      <ul className="mt-5 flex flex-col gap-1.5">
        {TICKETS.map((t, i) => {
          const resolved = step > i;
          return (
            <li
              key={t.id}
              className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2"
            >
              <span className="mono caption-5 shrink-0 text-[var(--text-tertiary)]">#{t.id}</span>
              <span className="min-w-0 flex-1">
                <span
                  className={`caption-1 block truncate transition-colors duration-300 ${
                    resolved ? 'text-[var(--text-tertiary)]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {t.title}
                </span>
              </span>
              <span className="caption-5 hidden shrink-0 text-[var(--text-tertiary)] md:inline">{t.team}</span>
              <StatusPill resolved={resolved} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const RING_R = 52;

export function WebsitePanel({ reduced }: PanelProps) {
  const metrics = [
    { label: 'Largest paint', from: 4.8, to: 1.6, decimals: 1, suffix: 's' },
    { label: 'Layout shift', from: 0.31, to: 0.02, decimals: 2, suffix: '' },
    { label: 'Page weight', from: 6.2, to: 1.1, decimals: 1, suffix: ' MB' },
  ];
  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        title="Website speed"
        meta="yourshop.com · mobile"
        metric={
          <span className="caption-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[var(--text-secondary)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--status-success)]" />
            Passing
          </span>
        }
      />
      <div className="mt-8 flex flex-row items-center gap-4 sm:mt-10 sm:gap-8">
        <div className="relative h-24 w-24 shrink-0 sm:h-[136px] sm:w-[136px]">
          <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="64" cy="64" r={RING_R} fill="none" stroke="var(--bg-elevated)" strokeWidth="8" />
            <motion.circle
              cx="64"
              cy="64"
              r={RING_R}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="8"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1 1"
              initial={{ strokeDashoffset: reduced ? 0.08 : 0.62 }}
              animate={{ strokeDashoffset: 0.08 }}
              transition={reduced ? { duration: 0 } : { duration: 1.8, delay: 0.3, ease: EASE_OUT }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="heading-5 text-[var(--text-primary)] sm:heading-3">
              <CountUp className="mono" from={38} to={92} duration={1.8} delay={0.3} reduced={reduced} />
            </span>
            <span className="caption-5 text-[var(--text-tertiary)]">score</span>
          </div>
        </div>

        <dl className="flex w-full flex-1 flex-col gap-2">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5"
            >
              <dt className="caption-1 text-[var(--text-secondary)]">{m.label}</dt>
              <dd className="flex items-baseline gap-2">
                <span className="mono caption-5 text-[var(--text-tertiary)] line-through">
                  {m.from.toFixed(m.decimals)}
                  {m.suffix}
                </span>
                <CountUp
                  className="mono caption-1 text-[var(--text-primary)]"
                  from={m.from}
                  to={m.to}
                  decimals={m.decimals}
                  suffix={m.suffix}
                  duration={1.8}
                  delay={0.3}
                  reduced={reduced}
                />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function BrandGlyph({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true" focusable="false">
      <path d={path} />
    </svg>
  );
}

const FLOW = [
  { tool: 'Shopify', action: 'Order #1042 received', icon: <BrandGlyph path={siShopify.path} /> },
  { tool: 'Sheets', action: 'Row added to Orders', icon: <BrandGlyph path={siGooglesheets.path} /> },
  { tool: 'Xero', action: 'Invoice INV 0381 created', icon: <BrandGlyph path={siXero.path} /> },
  { tool: 'Slack', action: 'Posted to #orders', icon: <SlackLogo weight="fill" className="h-4 w-4" aria-hidden="true" /> },
];
const FLOW_STEP_MS = 620;

export function AutomationsPanel({ reduced }: PanelProps) {
  const step = useTicker(FLOW.length, FLOW_STEP_MS, reduced, 400);
  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        title="New order flow"
        meta="Runs on every order · no copy and paste"
        metric={
          <p className="caption-5 text-[var(--text-tertiary)]">
            <span className="title-1 block text-[var(--accent-text)]">
              <CountUp
                className="mono"
                from={0}
                to={2.4}
                decimals={1}
                suffix="s"
                duration={(FLOW.length * FLOW_STEP_MS) / 1000}
                delay={0.4}
                reduced={reduced}
              />
            </span>
            run time
          </p>
        }
      />
      <ol className="mt-5 flex flex-col">
        {FLOW.map((s, i) => {
          const done = step > i;
          const last = i === FLOW.length - 1;
          return (
            <li key={s.tool} className="relative flex gap-3 pb-3 last:pb-0">
              {!last && (
                <span aria-hidden="true" className="absolute left-[17px] top-9 bottom-0 w-px bg-[var(--rule)]">
                  <motion.span
                    className="absolute inset-x-0 top-0 block h-full origin-top bg-[var(--text-tertiary)]"
                    initial={false}
                    animate={{ scaleY: step > i + 1 ? 1 : 0 }}
                    transition={{ duration: reduced ? 0 : 0.4, ease: EASE_OUT }}
                  />
                </span>
              )}
              <span
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                  done
                    ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-tertiary)]'
                }`}
              >
                {s.icon}
              </span>
              <span className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <span className="min-w-0">
                  <span className="caption-5 block text-[var(--text-tertiary)]">{s.tool}</span>
                  <span
                    className={`caption-1 block truncate transition-colors duration-300 ${
                      done ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]'
                    }`}
                  >
                    {s.action}
                  </span>
                </span>
                <motion.span
                  initial={false}
                  animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.6 }}
                  transition={{ duration: reduced ? 0 : 0.3, ease: EASE_OUT }}
                  className="shrink-0 text-[var(--status-success)]"
                >
                  <Check weight="bold" className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const BACKUPS = [
  { name: 'Google Workspace', size: '38.2 GB' },
  { name: 'Shopify store', size: '1.4 GB' },
  { name: 'Accounting files', size: '6.7 GB' },
  { name: 'Website and database', size: '2.1 GB' },
];
const ACCOUNTS = 14;

export function SecurityPanel({ reduced }: PanelProps) {
  const step = useTicker(BACKUPS.length, 480, reduced, 400);
  const mfa = useTicker(5, 300, reduced, 900); // 9/14 → 14/14
  const on = ACCOUNTS - 5 + mfa;
  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        title="Backups and access"
        meta="Nightly at 02:00 · restore tested monthly"
        metric={
          <p className="caption-5 text-[var(--text-tertiary)]">
            <span className="mono title-1 block text-[var(--accent-text)]">
              {on}/{ACCOUNTS}
            </span>
            accounts with MFA
          </p>
        }
      />
      <ul className="mt-5 flex flex-col gap-2">
        {BACKUPS.map((b, i) => {
          const done = step > i;
          return (
            <li
              key={b.name}
              className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5"
            >
              <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                <motion.span
                  initial={false}
                  animate={{ opacity: done ? 0 : 1 }}
                  className="absolute h-3.5 w-3.5 rounded-full border border-[var(--border-strong)]"
                  aria-hidden="true"
                />
                <motion.span
                  initial={false}
                  animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.5 }}
                  transition={{ duration: reduced ? 0 : 0.3, ease: EASE_OUT }}
                  className="text-[var(--status-success)]"
                >
                  <Check weight="bold" className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              </span>
              <span className="caption-1 min-w-0 flex-1 truncate text-[var(--text-primary)]">{b.name}</span>
              <span className="mono caption-5 shrink-0 text-[var(--text-tertiary)]">{b.size}</span>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 flex gap-1" aria-hidden="true">
        {Array.from({ length: ACCOUNTS }, (_, i) => (
          <span
            key={i}
            className="h-1.5 flex-1 rounded-full transition-colors duration-300"
            style={{ backgroundColor: i < on ? 'var(--status-success)' : 'var(--bg-elevated)' }}
          />
        ))}
      </div>
    </div>
  );
}
