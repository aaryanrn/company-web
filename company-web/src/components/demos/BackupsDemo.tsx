import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, CircleNotch, ShieldCheck } from '@phosphor-icons/react';
import { siteContent } from '../../data/siteContent';
import { EASE_OUT, useReducedMotion } from '../../hooks/useReducedMotion';
import { useDemoSequence } from '../../hooks/useDemoSequence';
import { DemoFrame } from './DemoFrame';
import { useDemoTrigger } from './useDemoTrigger';

const backups = siteContent.watchItWork.backups;
const MFA_STEPS = backups.mfaAfter - backups.mfaBefore;
/** One beat per user switched to MFA, then one per backup verified. */
const TIMELINE = [
  ...Array.from({ length: MFA_STEPS }, (_, i) => 600 + i * 260),
  ...backups.jobs.map((_, i) => 600 + MFA_STEPS * 260 + 500 + i * 700),
];

/** Cloud and security: MFA coverage climbs to every user, then each nightly backup is verified. */
export function BackupsDemo({ index, active }: { index?: string; active?: boolean }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const running = useDemoTrigger(ref, active);
  const { step, replay } = useDemoSequence(TIMELINE, { active: running, reducedMotion: reduced });

  useEffect(() => {
    if (running) replay();
  }, [running, replay]);

  const protectedUsers = backups.mfaBefore + Math.min(step, MFA_STEPS);
  const verified = Math.max(0, step - MFA_STEPS);
  const percent = Math.round((protectedUsers / backups.users) * 100);
  const fade = reduced ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT };

  return (
    <DemoFrame index={index} title={backups.title} caption={backups.caption} onReplay={replay}>
      <p className="sr-only">
        Two factor sign in turned on for {backups.mfaAfter} of {backups.users} users. Nightly backups verified for{' '}
        {backups.jobs.map((j) => j.name).join(', ')}.
      </p>

      <div ref={ref} aria-hidden="true">
        <div className="flex items-end justify-between gap-4 px-4 pt-5 sm:px-6">
          <div>
            <p className="caption-5 text-[var(--text-tertiary)]">Accounts with MFA</p>
            <p className="mono! heading-2 mt-2 text-[var(--accent-text)]">{percent}%</p>
          </div>
          <p className="caption-5 pb-1 text-[var(--text-tertiary)]">
            <span className="mono text-[var(--text-primary)]">{protectedUsers}</span> of{' '}
            <span className="mono">{backups.users}</span> users
          </p>
        </div>

        <ul className="grid grid-cols-12 gap-1.5 px-4 pt-5 pb-6 sm:px-6">
          {Array.from({ length: backups.users }, (_, i) => {
            const on = i < protectedUsers;
            return (
              <li
                key={i}
                className={`grid aspect-square place-items-center rounded-md border transition-colors duration-300 ease-[var(--ease-out)] ${
                  on
                    ? 'border-[var(--border-default)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-tertiary)]'
                }`}
              >
                <ShieldCheck weight={on ? 'fill' : 'regular'} className="h-3.5 w-3.5" />
              </li>
            );
          })}
        </ul>

        <div className="border-t border-[var(--border-subtle)]">
          <p className="caption-5 px-4 pt-4 text-[var(--text-tertiary)] sm:px-6">Nightly backups</p>
          <ul className="pt-2 pb-2">
            {backups.jobs.map((job, i) => {
              const done = i < verified;
              const checking = !done && i === verified && step >= MFA_STEPS && !reduced;
              return (
                <li
                  key={job.name}
                  className="grid grid-cols-[1fr_auto_88px] items-center gap-3 px-4 py-2.5 sm:px-6"
                >
                  <span className="body-6 truncate text-[var(--text-primary)]">{job.name}</span>
                  <span className="mono caption-5 text-[var(--text-tertiary)]">{job.time}</span>
                  <span className="caption-5 relative flex h-5 items-center justify-end">
                    <motion.span
                      initial={false}
                      animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                      transition={fade}
                      className="absolute right-0 inline-flex items-center gap-1.5 text-[var(--text-primary)]"
                    >
                      <CheckCircle weight="fill" className="h-3.5 w-3.5 text-[var(--status-success)]" />
                      Verified
                    </motion.span>
                    <motion.span
                      initial={false}
                      animate={done ? { opacity: 0, y: -6 } : { opacity: 1, y: 0 }}
                      transition={fade}
                      className="absolute right-0 inline-flex items-center gap-1.5 text-[var(--text-tertiary)]"
                    >
                      <CircleNotch className={`h-3.5 w-3.5 ${checking ? 'animate-spin' : ''}`} />
                      {checking ? 'Testing' : 'Queued'}
                    </motion.span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </DemoFrame>
  );
}
