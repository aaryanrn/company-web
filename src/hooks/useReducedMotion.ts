import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

export const APPLE_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export function useReducedMotion(): boolean {
  const prefersReduced = useFramerReducedMotion();
  return Boolean(prefersReduced);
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
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: REVEAL_VIEWPORT,
    transition: {
      duration: 0.65,
      delay,
      ease: APPLE_EASE,
    },
  };
}
