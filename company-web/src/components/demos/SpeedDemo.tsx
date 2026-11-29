import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { siteContent } from '../../data/siteContent';
import { EASE_OUT, useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoFrame } from './DemoFrame';
import { useDemoTrigger } from './useDemoTrigger';

const speed = siteContent.watchItWork.speed;

/** The ring is the one accent moment: it fills in signal blue as the score climbs. */
function ScoreRing({ score, done }: { score: number; done: boolean }) {
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="none" stroke="var(--bg-hover)" strokeWidth="3" />
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke={done ? 'var(--accent)' : 'var(--text-secondary)'}
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={100 - score}
          transform="rotate(-90 50 50)"
          style={{ transition: 'stroke 500ms var(--ease-out)' }}
        />
      </svg>
      <p
        aria-hidden="true"
        className={`mono! heading-3 absolute inset-0 grid place-items-center transition-colors duration-500 ease-[var(--ease-out)] ${
          done ? 'text-[var(--accent-text)]' : 'text-[var(--text-primary)]'
        }`}
      >
        {Math.round(score)}
      </p>
    </div>
  );
}

export function SpeedDemo({ index, active }: { index?: string; active?: boolean }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const running = useDemoTrigger(ref, active);
  const [run, setRun] = useState(0);
  const [score, setScore] = useState<number>(reduced ? speed.scoreAfter : speed.scoreBefore);

  useEffect(() => {
    if (reduced) {
      setScore(speed.scoreAfter);
      return undefined;
    }
    if (!running) return undefined;
    setScore(speed.scoreBefore);
    const controls = animate(speed.scoreBefore, speed.scoreAfter, {
      duration: 2.2,
      delay: 0.5,
      ease: EASE_OUT,
      onUpdate: setScore,
    });
    return () => controls.stop();
  }, [running, run, reduced]);

  const done = score >= speed.scoreAfter - 0.5;

  return (
    <DemoFrame index={index} title={speed.title} caption={speed.caption} onReplay={() => setRun((r) => r + 1)}>
      <p className="sr-only">
        Mobile Lighthouse performance score improved from {speed.scoreBefore} to {speed.scoreAfter}.
      </p>
      <div ref={ref} aria-hidden="true">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="mono caption-5 truncate text-[var(--text-secondary)]">{speed.storeName}</p>
          <p className="caption-5 shrink-0 text-[var(--text-tertiary)]">Mobile</p>
        </div>
        <span className="rule" />

        <div className="flex items-center gap-6 px-4 py-8 sm:gap-8 sm:px-6">
          <ScoreRing score={score} done={done} />
          <div className="min-w-0 flex-1">
            <p className="caption-5 text-[var(--text-tertiary)]">Performance score</p>
            <p className="mono! heading-6 mt-2 flex items-baseline gap-3">
              <span className="text-[var(--text-tertiary)]">{speed.scoreBefore}</span>
              <span className="text-[var(--text-tertiary)]">→</span>
              <span className="text-[var(--text-primary)]">{speed.scoreAfter}</span>
            </p>
          </div>
        </div>

        <table className="caption-2 w-full border-collapse">
          <thead>
            <tr className="caption-5 text-[var(--text-tertiary)]">
              <th scope="col" className="px-4 pb-2 text-left font-normal sm:px-6">Metric</th>
              <th scope="col" className="pb-2 text-right font-normal">Before</th>
              <th scope="col" className="px-4 pb-2 text-right font-normal sm:px-6">After</th>
            </tr>
          </thead>
          <tbody>
            {speed.metrics.map((metric) => (
              <tr key={metric.label} className="border-t border-[var(--rule)]">
                <th scope="row" className="px-4 py-3 text-left font-normal text-[var(--text-secondary)] sm:px-6">
                  {metric.label}
                </th>
                <td className="mono py-3 text-right text-[var(--text-tertiary)]">{metric.before}</td>
                <td
                  className={`mono px-4 py-3 text-right transition-opacity duration-500 ease-[var(--ease-out)] sm:px-6 ${
                    done ? 'text-[var(--text-primary)] opacity-100' : 'text-[var(--text-tertiary)] opacity-40'
                  }`}
                >
                  {metric.after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DemoFrame>
  );
}
