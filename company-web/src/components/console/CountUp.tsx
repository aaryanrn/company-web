import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';
import { EASE_OUT } from '../../hooks/useReducedMotion';

interface CountUpProps {
  from: number;
  to: number;
  /** Seconds. */
  duration?: number;
  delay?: number;
  decimals?: number;
  suffix?: string;
  reduced: boolean;
  className?: string;
}

/** Tabular number that eases from `from` to `to`. Writes to the DOM directly, so no re-renders per frame. */
export function CountUp({ from, to, duration = 1.6, delay = 0.2, decimals = 0, suffix = '', reduced, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (v: number) => `${v.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.textContent = format(to);
      return;
    }
    el.textContent = format(from);
    const controls = animate(from, to, {
      duration,
      delay,
      ease: EASE_OUT,
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to, duration, delay, decimals, suffix, reduced]);

  return (
    <span ref={ref} className={className}>
      {format(reduced ? to : from)}
    </span>
  );
}
