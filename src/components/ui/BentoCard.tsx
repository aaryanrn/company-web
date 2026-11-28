import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { getRevealProps, useReducedMotion } from '../../hooks/useReducedMotion';

export interface BentoCardProps {
  eyebrow: string;
  title: string;
  summary: string;
  span?: 'wide' | 'narrow';
  delay?: number;
  visual?: ReactNode;
  onSelect: () => void;
}

export function BentoCard({
  eyebrow,
  title,
  summary,
  span = 'narrow',
  delay = 0,
  visual,
  onSelect,
}: BentoCardProps) {
  const reducedMotion = useReducedMotion();
  const reveal = getRevealProps(reducedMotion, delay);

  const spanClasses = span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';

  return (
    <motion.article
      {...reveal}
      className={`${spanClasses} group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] p-7 sm:p-9 transition-colors duration-300 hover:border-[rgba(0,0,0,0.16)]`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Inspect ${title} deliverables and tech stack`}
        className="flex h-full w-full flex-col justify-between text-left cursor-pointer focus-visible:outline-none"
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <span className="text-[12px] font-medium tracking-[0.01em] text-[#6E6E73]">
              {eyebrow}
            </span>
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(0,0,0,0.08)] bg-white text-[#1D1D1F] transition-colors duration-200 group-hover:border-[#0066CC] group-hover:text-[#0066CC]"
              aria-hidden="true"
            >
              <Plus className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </div>

          <h3 className="display-heading mt-3 text-[24px] sm:text-[28px] text-[#1D1D1F]">
            {title}
          </h3>

          <p className="mt-3 max-w-[48ch] text-[16px] leading-[1.5] text-[#6E6E73]">
            {summary}
          </p>
        </div>

        {visual && <div className="mt-7 w-full">{visual}</div>}

        <div className="mt-6 flex items-center gap-1.5 text-[14px] font-medium text-[#0066CC]">
          <span>View deliverables &amp; stack</span>
        </div>
      </button>
    </motion.article>
  );
}
