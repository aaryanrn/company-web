import { useCallback, useEffect, useState } from 'react';

export interface DemoSequenceOptions {
  /** Only advances while true (e.g. while the element is in view). Pauses, never resets, when false. */
  active: boolean;
  /** Under reduced motion the sequence is pinned to its final state. */
  reducedMotion: boolean;
  /** Restart from 0 after the last step. */
  loop?: boolean;
  /** Pause on the final state before looping. */
  holdMs?: number;
}

/**
 * Drives a scripted demo. `timeline` holds absolute offsets (ms) for each step and must be a
 * stable reference (module constant or memoised). Returns how many steps have fired.
 */
export function useDemoSequence(
  timeline: readonly number[],
  { active, reducedMotion, loop = false, holdMs = 2200 }: DemoSequenceOptions
) {
  const total = timeline.length;
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reducedMotion || !active) return undefined;

    let timer: ReturnType<typeof setTimeout>;
    if (step >= total) {
      if (!loop) return undefined;
      timer = setTimeout(() => setStep(0), holdMs);
    } else {
      const previous = step === 0 ? 0 : timeline[step - 1];
      timer = setTimeout(() => setStep((s) => s + 1), Math.max(0, timeline[step] - previous));
    }
    return () => clearTimeout(timer);
  }, [step, active, reducedMotion, loop, holdMs, total, timeline]);

  const replay = useCallback(() => setStep(0), []);
  const current = reducedMotion ? total : step;

  return { step: current, done: current >= total, replay };
}
