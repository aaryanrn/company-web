import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

export const SPATIAL_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SPATIAL_DURATION = 0.28;

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.18,
} as const;

export function useReducedMotion(): boolean {
  const prefersReduced = useFramerReducedMotion();
  return Boolean(prefersReduced);
}

export function getSpatialTransition(reducedMotion: boolean) {
  return reducedMotion
    ? { duration: 0 }
    : { duration: SPATIAL_DURATION, ease: SPATIAL_EASE };
}

export function getRevealProps(reducedMotion: boolean, delay = 0) {
  if (reducedMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: REVEAL_VIEWPORT,
      transition: { duration: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: REVEAL_VIEWPORT,
    transition: {
      duration: 0.55,
      delay,
      ease: SPATIAL_EASE,
    },
  };
}
