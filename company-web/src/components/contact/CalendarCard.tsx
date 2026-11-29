import { lazy, Suspense, useMemo, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Clock, EnvelopeSimple } from '@phosphor-icons/react';
import { siteContent } from '../../data/siteContent';

const CalEmbed = lazy(() => import('./CalEmbed'));

/** Illustrative slot times in the visitor's own time zone. Clicking one drafts an email. */
const SLOT_TIMES = ['09:30', '11:00', '14:30', '16:00'] as const;

function nextWeekdays(count: number, from = new Date()): Date[] {
  const days: Date[] = [];
  const cursor = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function localZoneLabel(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(new Date());
    return parts.find((p) => p.type === 'timeZoneName')?.value ?? 'your time';
  } catch {
    return 'your time';
  }
}

const dayLong = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const weekdayShort = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });

/** Flat mini calendar shown while no Cal.com link is configured. */
function CalendarFallback() {
  const { brand, contact } = siteContent;
  const days = useMemo(() => nextWeekdays(10), []);
  const [selected, setSelected] = useState(0);
  const zone = useMemo(localZoneLabel, []);
  const monthLabel = useMemo(() => {
    const first = days[0];
    const last = days[days.length - 1];
    const fmt = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });
    if (first.getMonth() === last.getMonth()) return fmt.format(first);
    const m = new Intl.DateTimeFormat('en-GB', { month: 'short' });
    return `${m.format(first)} to ${m.format(last)} ${last.getFullYear()}`;
  }, [days]);

  const mailtoFor = (time: string) => {
    const subject = `${contact.calTitle}: ${dayLong.format(days[selected])}, ${time} (${zone})`;
    return `mailto:${brand.email}?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4">
        <p className="title-3 text-[var(--text-primary)]">{monthLabel}</p>
        <p className="mono caption-5 uppercase tracking-wider text-[var(--text-tertiary)]">{zone}</p>
      </div>

      <div role="group" aria-label="Choose a day" className="mt-4 grid grid-cols-5 gap-2">
        {days.map((day, i) => {
          const active = i === selected;
          return (
            <button
              key={day.toISOString()}
              type="button"
              aria-pressed={active}
              aria-label={dayLong.format(day)}
              onClick={() => setSelected(i)}
              className={`flex min-h-14 flex-col items-center justify-center rounded-lg border py-2 transition-colors duration-300 ease-[var(--ease-out)] active:scale-[0.98] ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                  : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="mono caption-5 uppercase">{weekdayShort.format(day)}</span>
              <span className="mono title-2">{day.getDate()}</span>
            </button>
          );
        })}
      </div>

      <p className="caption-1 mt-6 text-[var(--text-secondary)]" id="slot-label">
        {dayLong.format(days[selected])}
      </p>
      <ul aria-labelledby="slot-label" className="mt-3 grid grid-cols-2 gap-2">
        {SLOT_TIMES.map((time) => (
          <li key={time}>
            <a
              href={mailtoFor(time)}
              className="mono body-6 flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--border-default)] text-[var(--text-primary)] transition-colors duration-300 ease-[var(--ease-out)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] active:scale-[0.98]"
            >
              <Clock aria-hidden="true" className="h-4 w-4 text-[var(--text-tertiary)]" />
              {time}
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <p className="body-6 text-[var(--text-secondary)]">{contact.calFallback}</p>
        <a
          href={`mailto:${brand.email}?subject=${encodeURIComponent(contact.calTitle)}`}
          className="body-6 mt-3 inline-flex min-h-11 items-center gap-2 text-[var(--text-primary)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors duration-300 hover:decoration-[var(--text-primary)]"
        >
          <EnvelopeSimple aria-hidden="true" className="h-4 w-4 text-[var(--text-tertiary)]" />
          {brand.email}
        </a>
      </div>
    </div>
  );
}

export function CalendarCard() {
  const { contact } = siteContent;
  const ref = useRef<HTMLDivElement>(null);
  const nearView = useInView(ref, { once: true, margin: '600px 0px' });
  const hasCal = contact.calLink.trim().length > 0;

  return (
    <div
      ref={ref}
      className="flex h-full flex-col"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="heading-6 text-[var(--text-primary)]">{contact.calTitle}</h3>
        <span className="caption-2 mt-1 shrink-0 text-[var(--text-tertiary)]">20 min</span>
      </div>
      <div aria-hidden="true" className="h-6" />

      <div className="flex-1">
        {hasCal && nearView ? (
          <Suspense fallback={<CalendarFallback />}>
            <div className="h-full min-h-[560px]">
              <CalEmbed calLink={contact.calLink} />
            </div>
          </Suspense>
        ) : (
          <CalendarFallback />
        )}
      </div>
    </div>
  );
}
