import { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck } from '@phosphor-icons/react';
import { siteContent } from '../../data/siteContent';
import { EASE_OUT, useReducedMotion } from '../../hooks/useReducedMotion';
import { useDemoSequence } from '../../hooks/useDemoSequence';
import { DemoFrame } from './DemoFrame';
import { useDemoTrigger } from './useDemoTrigger';

const chat = siteContent.watchItWork.chat;

type ChatEvent = { at: number; kind: 'typing' | 'show' | 'booked'; index: number };

/** Builds the script: visitor messages appear, bot messages get a typing beat sized to their length. */
function buildChatEvents(): ChatEvent[] {
  const events: ChatEvent[] = [];
  let t = 400;
  chat.messages.forEach((message, index) => {
    if (message.from === 'visitor') {
      t += index === 0 ? 0 : 1100;
      events.push({ at: t, kind: 'show', index });
    } else {
      t += 500;
      events.push({ at: t, kind: 'typing', index });
      t += Math.min(1700, 600 + message.text.length * 9);
      events.push({ at: t, kind: 'show', index });
    }
  });
  events.push({ at: t + 700, kind: 'booked', index: -1 });
  return events;
}

const EVENTS = buildChatEvents();
const TIMELINE = EVENTS.map((e) => e.at);

export function ChatDemo({ index, active }: { index?: string; active?: boolean }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const running = useDemoTrigger(ref, active);
  const { step, replay } = useDemoSequence(TIMELINE, { active: running, reducedMotion: reduced });

  // Start over each time the demo becomes the active one.
  useEffect(() => {
    if (running) replay();
  }, [running, replay]);

  const { shown, typing, booked } = useMemo(() => {
    const fired = EVENTS.slice(0, step);
    return {
      shown: new Set(fired.filter((e) => e.kind === 'show').map((e) => e.index)),
      typing: new Set(fired.filter((e) => e.kind === 'typing').map((e) => e.index)),
      booked: fired.some((e) => e.kind === 'booked'),
    };
  }, [step]);

  const fade = reduced ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT };

  return (
    <DemoFrame index={index} title={chat.title} caption={chat.caption} onReplay={replay}>
      {/* Screen readers get the full transcript; the animated version is decorative. */}
      <ol className="sr-only">
        {chat.messages.map((m, i) => (
          <li key={i}>
            {m.from === 'visitor' ? 'Visitor' : chat.businessName}: {m.text}
          </li>
        ))}
        <li>{chat.bookedLabel}</li>
      </ol>

      <div ref={ref} aria-hidden="true">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="body-5 truncate text-[var(--text-primary)]">{chat.businessName}</p>
          <p className="caption-5 flex shrink-0 items-center gap-2 text-[var(--text-secondary)]">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--status-success)]" />
            Online
          </p>
        </div>
        <span className="rule" />

        <div className="flex flex-col gap-3 px-4 py-6 sm:px-6">
          {chat.messages.map((message, i) => {
            const visitor = message.from === 'visitor';
            const isShown = shown.has(i);
            const isTyping = !isShown && typing.has(i);
            return (
              <div key={i} className={`relative flex ${visitor ? 'justify-end' : 'justify-start'}`}>
                <motion.p
                  initial={false}
                  animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={fade}
                  className={`body-6 max-w-[85%] rounded-xl px-4 py-2 ${
                    visitor
                      ? 'bg-[var(--text-primary)] text-[var(--text-inverse)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  }`}
                >
                  {message.text}
                </motion.p>
                {isTyping && (
                  <span className="absolute top-0 left-0 inline-flex items-center gap-1 rounded-xl bg-[var(--bg-elevated)] px-4 py-3">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        className="h-1.5 w-1.5 rounded-full bg-[var(--text-secondary)]"
                        animate={{ opacity: [0.25, 1, 0.25] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15, ease: EASE_OUT }}
                      />
                    ))}
                  </span>
                )}
              </div>
            );
          })}

          <motion.div
            initial={false}
            animate={booked ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={fade}
            className="mt-4 flex justify-center"
          >
            <span className="caption-1 inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] px-3 py-2 text-[var(--accent-text)]">
              <CalendarCheck className="h-4 w-4" />
              {chat.bookedLabel}
            </span>
          </motion.div>
        </div>
      </div>
    </DemoFrame>
  );
}
