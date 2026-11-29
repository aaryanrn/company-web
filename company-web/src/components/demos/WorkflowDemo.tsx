import { useEffect, useRef, useState } from 'react';
import { Lightning } from '@phosphor-icons/react';
import { siteContent } from '../../data/siteContent';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoFrame } from './DemoFrame';
import { useDemoTrigger } from './useDemoTrigger';

const workflow = siteContent.watchItWork.workflow;
const TOTAL_MS = workflow.steps[workflow.steps.length - 1].ms;
/** A beat before the trigger fires, so the run reads as an event. */
const LEAD_MS = 600;

export function WorkflowDemo({ index, active }: { index?: string; active?: boolean }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const running = useDemoTrigger(ref, active);
  const [run, setRun] = useState(0);
  const [elapsed, setElapsed] = useState<number>(reduced ? TOTAL_MS : -1);

  useEffect(() => {
    if (reduced) {
      setElapsed(TOTAL_MS);
      return undefined;
    }
    if (!running) return undefined;
    setElapsed(-1);
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const t = now - start - LEAD_MS;
      setElapsed(Math.min(t, TOTAL_MS));
      if (t < TOTAL_MS) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, run, reduced]);

  const started = elapsed >= 0;
  // The active step is the latest one that has fired.
  const activeIndex = started ? workflow.steps.filter((s) => elapsed >= s.ms).length - 1 : -1;

  return (
    <DemoFrame index={index} title={workflow.title} caption={workflow.caption} onReplay={() => setRun((r) => r + 1)}>
      <ol className="sr-only">
        <li>Trigger: {workflow.trigger}</li>
        {workflow.steps.map((s) => (
          <li key={s.app}>
            {s.app}: {s.action} after {s.ms} milliseconds
          </li>
        ))}
      </ol>
      <div ref={ref} aria-hidden="true">
        <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
          <Lightning
            className={`h-4 w-4 transition-colors duration-300 ease-[var(--ease-out)] ${
              started ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]'
            }`}
          />
          <p className="caption-5 text-[var(--text-tertiary)]">Trigger</p>
          <p className="body-5 truncate text-[var(--text-primary)]">{workflow.trigger}</p>
        </div>

        <ol>
          {workflow.steps.map((step, i) => {
            const lit = i <= activeIndex;
            const current = i === activeIndex;
            return (
              <li key={step.app}>
                <span className="rule" />
                <div className="grid grid-cols-[8px_64px_1fr_auto] items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-300 ease-[var(--ease-out)] ${
                      current ? 'bg-[var(--text-primary)]' : lit ? 'bg-[var(--text-tertiary)]' : 'bg-[var(--bg-hover)]'
                    }`}
                  />
                  <span
                    className={`caption-5 transition-colors duration-300 ease-[var(--ease-out)] ${
                      lit ? 'text-[var(--text-secondary)]' : 'text-[var(--text-tertiary)]'
                    }`}
                  >
                    {step.app}
                  </span>
                  <span
                    className={`body-6 min-w-0 truncate transition-colors duration-300 ease-[var(--ease-out)] ${
                      current ? 'text-[var(--text-primary)]' : lit ? 'text-[var(--text-secondary)]' : 'text-[var(--text-tertiary)]'
                    }`}
                  >
                    {step.action}
                  </span>
                  <span className="mono caption-5 text-[var(--text-tertiary)]">+{step.ms}ms</span>
                </div>
              </li>
            );
          })}
        </ol>

        <span className="rule" />
        <div className="flex items-end justify-between gap-4 px-4 py-4 sm:px-6">
          <p className="caption-5 text-[var(--text-tertiary)]">Total run time</p>
          <p className="mono! heading-5 text-[var(--accent-text)]">{(Math.max(0, elapsed) / 1000).toFixed(2)}s</p>
        </div>
      </div>
    </DemoFrame>
  );
}
