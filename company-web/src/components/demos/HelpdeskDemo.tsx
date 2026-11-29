import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, Laptop, DeviceMobile } from '@phosphor-icons/react';
import { siteContent } from '../../data/siteContent';
import { EASE_OUT, useReducedMotion } from '../../hooks/useReducedMotion';
import { useDemoSequence } from '../../hooks/useDemoSequence';
import { DemoFrame } from './DemoFrame';
import { useDemoTrigger } from './useDemoTrigger';

const helpdesk = siteContent.watchItWork.helpdesk;
const TICKETS = helpdesk.tickets.length;
/** One beat per ticket closing, then one per device finishing its update. */
const TIMELINE = [
  ...helpdesk.tickets.map((_, i) => 700 + i * 850),
  ...helpdesk.devices.map((_, i) => 700 + TICKETS * 850 + i * 450),
];

/** Everyday IT: tickets close one by one, then the device list turns up to date. */
export function HelpdeskDemo({ index, active }: { index?: string; active?: boolean }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const running = useDemoTrigger(ref, active);
  const { step, replay } = useDemoSequence(TIMELINE, { active: running, reducedMotion: reduced });

  useEffect(() => {
    if (running) replay();
  }, [running, replay]);

  const closed = Math.min(step, TICKETS);
  const devicesDone = Math.max(0, step - TICKETS);
  const fade = reduced ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT };

  return (
    <DemoFrame index={index} title={helpdesk.title} caption={helpdesk.caption} onReplay={replay}>
      <ul className="sr-only">
        {helpdesk.tickets.map((t) => (
          <li key={t.id}>
            Ticket {t.id}, {t.subject}: resolved in {t.minutes} minutes
          </li>
        ))}
        {helpdesk.devices.map((d) => (
          <li key={d.name}>
            {d.name} for {d.owner}: up to date
          </li>
        ))}
      </ul>

      <div ref={ref} aria-hidden="true">
        <div className="flex items-end justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="caption-5 text-[var(--text-tertiary)]">Open tickets</p>
            <p className="mono! heading-4 mt-1 text-[var(--accent-text)]">{TICKETS - closed}</p>
          </div>
          <p className="caption-5 text-[var(--text-tertiary)]">
            Resolved today <span className="mono text-[var(--text-primary)]">{closed}</span>
          </p>
        </div>

        <ul>
          {helpdesk.tickets.map((ticket, i) => {
            const done = i < closed;
            return (
              <li key={ticket.id} className="border-t border-[var(--rule)]">
                <div className="grid grid-cols-[48px_1fr_auto] items-center gap-3 px-4 py-3 sm:px-6">
                  <span className="mono caption-5 text-[var(--text-tertiary)]">{ticket.id}</span>
                  <span
                    className={`body-6 min-w-0 truncate transition-colors duration-300 ease-[var(--ease-out)] ${
                      done ? 'text-[var(--text-tertiary)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {ticket.subject}
                  </span>
                  <span className="caption-5 relative flex h-5 w-24 items-center justify-end">
                    <motion.span
                      initial={false}
                      animate={done ? { opacity: 0, y: -6 } : { opacity: 1, y: 0 }}
                      transition={fade}
                      className="absolute right-0 inline-flex items-center gap-1.5 text-[var(--text-secondary)]"
                    >
                      <Circle className="h-3.5 w-3.5" />
                      Open
                    </motion.span>
                    <motion.span
                      initial={false}
                      animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                      transition={fade}
                      className="absolute right-0 inline-flex items-center gap-1.5 text-[var(--text-primary)]"
                    >
                      <CheckCircle weight="fill" className="h-3.5 w-3.5 text-[var(--status-success)]" />
                      <span className="mono">{ticket.minutes}m</span>
                    </motion.span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 sm:px-6">
          <p className="caption-5 text-[var(--text-tertiary)]">Devices</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {helpdesk.devices.map((device, i) => {
              const done = i < devicesDone;
              const DeviceIcon = device.name.startsWith('iPhone') ? DeviceMobile : Laptop;
              return (
                <li
                  key={device.name}
                  className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2"
                >
                  <DeviceIcon className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
                  <span className="min-w-0 flex-1">
                    <span className="caption-1 block truncate text-[var(--text-primary)]">{device.name}</span>
                    <span className="caption-5 block truncate text-[var(--text-tertiary)]">
                      {done ? 'Up to date' : 'Updating'}
                    </span>
                  </span>
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ease-[var(--ease-out)] ${
                      done ? 'bg-[var(--status-success)]' : 'bg-[var(--status-warn)]'
                    }`}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </DemoFrame>
  );
}
