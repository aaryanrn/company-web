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
  const eyebrowColor = theme === 'dark' ? 'text-[#86868B]' : 'text-[#6E6E73]';
  const headlineColor = theme === 'dark' ? 'text-[#F5F5F7]' : 'text-[#1D1D1F]';
  const subheadlineColor = theme === 'dark' ? 'text-[#86868B]' : 'text-[#6E6E73]';

  return (
    <motion.div
      {...reveal}
      className={`flex flex-col ${alignClasses} ${className}`.trim()}
    >
      <p className={`text-[13px] font-medium tracking-[0.01em] ${eyebrowColor}`}>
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
