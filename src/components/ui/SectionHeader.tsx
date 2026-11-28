import { motion } from 'framer-motion';
import { getRevealProps, useReducedMotion } from '../../hooks/useReducedMotion';

export interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  subheadline?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  headline,
  subheadline,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeaderProps) {
  const reducedMotion = useReducedMotion();
  const reveal = getRevealProps(reducedMotion);

  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  const eyebrowColor =
    theme === 'dark' ? 'text-[var(--text-contrast-secondary)]' : 'text-[var(--accent-text)]';
  const headlineColor =
    theme === 'dark' ? 'text-[var(--text-contrast-primary)]' : 'text-[var(--text-primary)]';
  const subheadlineColor =
    theme === 'dark' ? 'text-[var(--text-contrast-secondary)]' : 'text-[var(--text-secondary)]';

  return (
    <motion.div
      {...reveal}
      className={`flex flex-col ${alignClasses} ${className}`.trim()}
    >
      <p className={`text-[12px] font-semibold uppercase tracking-[0.06em] ${eyebrowColor}`}>
        {eyebrow}
      </p>
      <h2
        className={`display-heading mt-3 text-[34px] sm:text-[44px] md:text-[50px] ${headlineColor}`}
      >
        {headline}
      </h2>
      {subheadline && (
        <p
          className={`prose-measure mt-4 text-[17px] md:text-[19px] ${subheadlineColor} ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subheadline}
        </p>
      )}
    </motion.div>
  );
}
