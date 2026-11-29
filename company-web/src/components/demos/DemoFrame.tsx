import type { ReactNode } from 'react';
import { ArrowCounterClockwise } from '@phosphor-icons/react';
import { siteContent } from '../../data/siteContent';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface DemoFrameProps {
  /** Legacy: demo number. No longer rendered. */
  index?: string;
  title: string;
  /** Short description, read by screen readers. The visible caption is the "Demo data" tag. */
  caption: string;
  onReplay: () => void;
  children: ReactNode;
}

/**
 * A live interface card: graphite bg-card, full 1px border, rounded-2xl. Title bar with a replay
 * control, the screen, then a tiny "Demo data" tag. No rings, no glow.
 */
export function DemoFrame({ title, caption, onReplay, children }: DemoFrameProps) {
  const reduced = useReducedMotion();
  const { demoTag, demoLabel } = siteContent.watchItWork;
  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)]">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-4 py-2 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden="true" className="flex gap-1.5">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="h-2 w-2 rounded-full bg-[var(--bg-hover)]" />
              ))}
            </span>
            <h3 className="title-4 truncate text-[var(--text-primary)]">{title}</h3>
          </div>
          {!reduced && (
            <button
              type="button"
              onClick={onReplay}
              aria-label={`Replay the ${title} demo`}
              className="caption-1 -mr-2 inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3 text-[var(--text-tertiary)] transition-colors duration-300 ease-[var(--ease-out)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
            >
              <ArrowCounterClockwise aria-hidden="true" className="h-4 w-4" />
              <span className="hidden sm:inline">Replay</span>
            </button>
          )}
        </div>
        {children}
      </div>
      <figcaption className="caption-5 mt-3 px-1 text-[var(--text-tertiary)]">
        {demoTag}
        <span className="sr-only">. {demoLabel}. {caption}</span>
      </figcaption>
    </figure>
  );
}
