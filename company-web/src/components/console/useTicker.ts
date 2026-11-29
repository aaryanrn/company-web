import { useEffect, useState } from 'react';

/**
 * Steps an integer from 0 up to `steps` every `interval` ms, after `delay`.
 * Reduced motion jumps straight to the end so panels render their final, static state.
 */
export function useTicker(steps: number, interval: number, reduced: boolean, delay = 400): number {
  const [step, setStep] = useState(reduced ? steps : 0);

  useEffect(() => {
    if (reduced) {
      setStep(steps);
      return;
    }
    setStep(0);
    let id: number | undefined;
    const start = window.setTimeout(() => {
      setStep(1);
      id = window.setInterval(() => {
        setStep((s) => {
          if (s + 1 >= steps && id !== undefined) window.clearInterval(id);
          return Math.min(steps, s + 1);
        });
      }, interval);
    }, delay);
    return () => {
      window.clearTimeout(start);
      if (id !== undefined) window.clearInterval(id);
    };
  }, [steps, interval, reduced, delay]);

  return step;
}
