import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import type { MediaAsset } from '../../data/siteContent';
import { getRevealProps, getSpatialTransition, useReducedMotion } from '../../hooks/useReducedMotion';

export interface BentoCardProps {
  eyebrow: string;
  title: string;
  summary: string;
  span?: 'wide' | 'narrow';
  delay?: number;
  image?: MediaAsset;
  visual?: ReactNode;
  onSelect: () => void;
}

export function BentoCard({
  eyebrow,
  title,
  summary,
  span = 'narrow',
  delay = 0,
  image,
  visual,
  onSelect,
}: BentoCardProps) {
  const reducedMotion = useReducedMotion();
  const reveal = getRevealProps(reducedMotion, delay);
  const spatialTransition = getSpatialTransition(reducedMotion);
  const spanClasses = span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';

  return (
    <motion.article
      {...reveal}
      whileHover={reducedMotion ? undefined : { scale: 1.012, y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.994 }}
      transition={spatialTransition}
      className={`${spanClasses} spatial-card group relative flex flex-col justify-between overflow-hidden p-6 sm:p-8 transition-colors duration-200 hover:border-[var(--border-strong)]`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Inspect ${title} deliverables`}
        className="relative z-10 flex h-full w-full flex-col justify-between rounded-[16px] text-left cursor-pointer"
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <span className="text-[12px] font-medium tracking-[0.01em] text-[var(--text-secondary)]">
              {eyebrow}
            </span>
            <span
              className="spatial-elevated flex h-8 w-8 shrink-0 items-center justify-center !rounded-full text-[var(--text-primary)] transition-transform duration-200 group-hover:rotate-90 group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-text)]"
              aria-hidden="true"
            >
              <Plus className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </div>

          <h3 className="display-heading mt-3 text-[24px] sm:text-[28px] text-[var(--text-primary)]">
            {title}
          </h3>

          <p className="mt-3 max-w-[48ch] text-[16px] leading-[1.5] text-[var(--text-secondary)]">
            {summary}
          </p>
        </div>

        {image && (
          <div className="mt-5 h-40 w-full overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
        )}

        {visual && <div className="mt-5 w-full">{visual}</div>}

        <div className="mt-6 flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent-text)]">
          <span>View deliverables</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
      </button>
    </motion.article>
  );
}
