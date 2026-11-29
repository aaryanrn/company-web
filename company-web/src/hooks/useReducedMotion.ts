import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

/** The one easing curve used across the site. Matches --ease-out in tokens.css. */
export const EASE_OUT: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];
export const DUR_FAST = 0.18;
export const DUR_BASE = 0.4;
export const DUR_SLOW = 0.7;

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export function useReducedMotion(): boolean {
  return Boolean(useFramerReducedMotion());
}

export function getTransition(reducedMotion: boolean, duration = DUR_BASE, delay = 0) {
  return reducedMotion ? { duration: 0 } : { duration, delay, ease: EASE_OUT };
}

/** Fade-and-rise reveal on scroll into view. */
export function getRevealProps(reducedMotion: boolean, delay = 0, distance = 24) {
  if (reducedMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: REVEAL_VIEWPORT,
      transition: { duration: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: REVEAL_VIEWPORT,
    transition: { duration: DUR_SLOW, delay, ease: EASE_OUT },
  };
}
