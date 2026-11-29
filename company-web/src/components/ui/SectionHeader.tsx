import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { getRevealProps, useReducedMotion } from '../../hooks/useReducedMotion';

export interface SectionHeaderProps {
  /** Legacy: section index. Ignored. */
  index?: string;
  /** Small quiet label above the headline, e.g. "Questions". */
  label: string;
  headline: ReactNode;
  /** Optional one line under the headline. */
  subheadline?: string;
  /** Legacy: right side element. Ignored (one idea per header). */
  aside?: ReactNode;
  /** Legacy: band tone. Ignored, the page is one dark surface. */
  tone?: 'dark' | 'bone';
  /** Left (default) or centered. */
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Section header: a quiet caption label, a heading-2 headline and an optional single line.
 * No rules, no index numbers. Generous space below so the content can breathe.
 */
export function SectionHeader({ label, headline, subheadline, align = 'left', className = '' }: SectionHeaderProps) {
  const reduced = useReducedMotion();
  const center = align === 'center';

  return (
    <motion.header
      {...getRevealProps(reduced)}
      className={`mb-16 md:mb-20 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`.trim()}
    >
      <p className="caption-1 text-[var(--text-tertiary)]">{label}</p>
      <h2 className="heading-4 mt-4 text-[var(--text-primary)] md:heading-2">{headline}</h2>
      {subheadline && (
        <p className={`body-7 mt-5 max-w-xl text-[var(--text-secondary)] ${center ? 'mx-auto' : ''}`.trim()}>
          {subheadline}
        </p>
      )}
    </motion.header>
  );
}
