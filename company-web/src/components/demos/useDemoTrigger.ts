import { type RefObject } from 'react';
import { useInView } from 'framer-motion';

/**
 * Decides when a demo runs. A parent can drive it with `active` (the sticky Services stage does);
 * otherwise the demo starts once it is 40% in view.
 */
export function useDemoTrigger(ref: RefObject<HTMLElement | null>, active?: boolean): boolean {
  const inView = useInView(ref, { amount: 0.4 });
  return active ?? inView;
}
