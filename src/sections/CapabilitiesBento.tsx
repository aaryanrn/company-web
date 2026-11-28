import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { siteContent, type CapabilityItem } from '../data/siteContent';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { BentoCard } from '../components/ui/BentoCard';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { CapabilityVisual } from '../components/visuals/CapabilityVisuals';
import { useReducedMotion } from '../hooks/useReducedMotion';

export interface CapabilitiesBentoProps {
  onSelectCapabilityInquiry: (interestValue: string) => void;
}

interface StickyCapabilityCardProps {
  item: CapabilityItem;
  index: number;
  total: number;
  isActive: boolean;
  progress: MotionValue<number>;
  onSelect: () => void;
}

function getCardKeyframes(index: number, total: number) {
  const denom = Math.max(1, total - 1);
  const center = index / denom;
  const step = 1 / denom;

  if (index === 0) {
    return {
      input: [0, step * 0.42, step * 0.96, 1],
      opacity: [1, 1, 0, 0],
      y: [0, 0, -28, -28],
      scale: [1, 1, 0.94, 0.94],
    };
  }

  if (index === total - 1) {
    const enterStart = Math.max(0, center - step * 0.62);
    const enterEnd = Math.max(enterStart + 0.05, center - step * 0.14);
    return {
      input: [0, enterStart, enterEnd, 1],
      opacity: [0, 0, 1, 1],
      y: [44, 44, 0, 0],
      scale: [0.96, 0.96, 1, 1],
    };
  }

  const enterStart = Math.max(0, center - step * 0.62);
  const enterEnd = Math.max(enterStart + 0.05, center - step * 0.14);
  const exitStart = Math.min(1 - 0.05, center + step * 0.24);
  const exitEnd = Math.min(1, center + step * 0.84);

  return {
    input: [0, enterStart, enterEnd, exitStart, exitEnd, 1],
    opacity: [0, 0, 1, 1, 0, 0],
    y: [44, 44, 0, 0, -28, -28],
    scale: [0.96, 0.96, 1, 1, 0.94, 0.94],
  };
}

/**
 * Single capability panel animated solely via GPU-composited transforms and
 * opacity driven by the parent scroll track.
 */
function StickyCapabilityCard({
  item,
  index,
  total,
  isActive,
  progress,
  onSelect,
}: StickyCapabilityCardProps) {
  const kf = getCardKeyframes(index, total);
  const opacity = useTransform(progress, kf.input, kf.opacity);
  const y = useTransform(progress, kf.input, kf.y);
  const scale = useTransform(progress, kf.input, kf.scale);

  return (
    <motion.article
      style={{
        opacity,
        y,
        scale,
        zIndex: isActive ? 20 : total - index,
        pointerEvents: isActive ? 'auto' : 'none',
      }}
      aria-hidden={!isActive}
      className="spatial-card absolute inset-0 overflow-hidden will-change-transform"
    >
      <button
        type="button"
        onClick={onSelect}
        tabIndex={isActive ? 0 : -1}
        aria-label={`Inspect ${item.title} deliverables`}
        className="group grid h-full w-full grid-cols-1 gap-6 p-6 text-left sm:p-8 lg:grid-cols-12 lg:items-stretch lg:gap-8 cursor-pointer"
      >
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[12px] font-medium tracking-[0.01em] text-[var(--text-secondary)]">
                {item.eyebrow}
              </span>
              <span
                className="spatial-elevated flex h-8 w-8 shrink-0 items-center justify-center !rounded-full text-[var(--text-primary)] transition-transform duration-200 group-hover:rotate-90 group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-text)]"
                aria-hidden="true"
              >
                <Plus className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </div>

            <h3 className="display-heading mt-5 text-[26px] sm:text-[32px] text-[var(--text-primary)]">
              {item.title}
            </h3>

            <p className="mt-3 max-w-[46ch] text-[15px] sm:text-[16px] leading-[1.55] text-[var(--text-secondary)]">
              {item.summary}
            </p>

            <ul className="mt-5 hidden space-y-2 sm:block">
              {item.deliverables.slice(0, 3).map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)]"
                >
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="truncate">{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
            <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent-text)]">
              <span>Inspect full deliverables</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
            <span className="tabular-metric text-[12px] font-medium text-[var(--text-tertiary)]">
              0{index + 1} / 0{total}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="relative h-44 w-full overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:h-52 lg:h-full lg:min-h-[240px]">
            <img
              src={item.image.src}
              alt={item.image.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>

          <div className="hidden sm:block">
            <CapabilityVisual visualKey={item.visualKey} />
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function CapabilitiesBento({ onSelectCapabilityInquiry }: CapabilitiesBentoProps) {
  const [selectedCapability, setSelectedCapability] = useState<CapabilityItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const items = siteContent.capabilities.items;
  const total = items.length;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 88px', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = Math.min(total - 1, Math.max(0, Math.round(latest * (total - 1))));
    if (next !== activeIndex) {
      setActiveIndex(next);
    }
  });

  const handleStepSelect = (index: number): void => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const rect = trackEl.getBoundingClientRect();
    const startY = window.scrollY + rect.top - 88;
    const maxScroll = Math.max(1, rect.height - (window.innerHeight - 88));
    const targetY = startY + (index / Math.max(1, total - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleInquire = (capabilityTitle: string): void => {
    setSelectedCapability(null);
    onSelectCapabilityInquiry(capabilityTitle);
  };

  return (
    <section id="capabilities" className="spatial-band py-20 md:py-28">
      <Container variant="bento">
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader
            eyebrow={siteContent.capabilities.eyebrow}
            headline={siteContent.capabilities.headline}
            subheadline={siteContent.capabilities.subheadline}
          />
        </div>

        {reducedMotion ? (
          <div className="mt-14 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
            {items.map((item, idx) => (
              <BentoCard
                key={item.id}
                eyebrow={item.eyebrow}
                title={item.title}
                summary={item.summary}
                span={item.span}
                delay={idx * 0.06}
                image={item.image}
                visual={<CapabilityVisual visualKey={item.visualKey} />}
                onSelect={() => setSelectedCapability(item)}
              />
            ))}
          </div>
        ) : (
          <div ref={trackRef} className="relative mt-12 min-h-[250vh]">
            <div className="sticky top-[88px] mx-auto max-w-[1120px] pb-6">
              <div
                role="tablist"
                aria-label="Capability tracks"
                className="mb-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {items.map((item, idx) => {
                    const selected = activeIndex === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => handleStepSelect(idx)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors duration-150 cursor-pointer ${
                          selected
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="tabular-metric opacity-75">0{idx + 1}</span>
                        <span className="hidden sm:inline">{item.eyebrow.split('·')[1]?.trim() ?? item.title}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="text-[12px] font-medium text-[var(--text-tertiary)]">
                  Scroll to cycle cards
                </span>
              </div>

              <div className="relative h-[500px] sm:h-[470px] lg:h-[450px]">
                {items.map((item, idx) => (
                  <StickyCapabilityCard
                    key={item.id}
                    item={item}
                    index={idx}
                    total={total}
                    isActive={activeIndex === idx}
                    progress={scrollYProgress}
                    onSelect={() => setSelectedCapability(item)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="spatial-card mx-auto mt-8 flex max-w-[1120px] flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] leading-[1.5] text-[var(--text-secondary)]">
            {siteContent.capabilities.footnote}
          </p>
          <Button
            href="#contact"
            variant="text"
            size="sm"
            withChevron
            className="shrink-0 self-start sm:self-center"
            onClick={() => onSelectCapabilityInquiry('General IT Request / Not Sure Yet')}
          >
            Ask about any IT task
          </Button>
        </div>
      </Container>

      <Modal
        isOpen={selectedCapability !== null}
        onClose={() => setSelectedCapability(null)}
        eyebrow={selectedCapability?.eyebrow}
        title={selectedCapability?.title ?? ''}
      >
        {selectedCapability && (
          <div className="space-y-5">
            <div className="h-40 w-full overflow-hidden rounded-[14px] border border-[var(--border-subtle)]">
              <img
                src={selectedCapability.image.src}
                alt={selectedCapability.image.alt}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-[15px] leading-[1.55] text-[var(--text-secondary)]">
              {selectedCapability.summary}
            </p>

            <div>
              <h4 className="text-[13px] font-semibold tracking-[0.01em] text-[var(--text-primary)]">
                Concrete Deliverables
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedCapability.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[var(--text-primary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-t border-[var(--border-subtle)] pt-4 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
              {selectedCapability.outcomeNote}
            </p>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
              <Button variant="secondary" size="md" onClick={() => setSelectedCapability(null)}>
                Close
              </Button>
              <Button
                href="#contact"
                variant="primary"
                size="md"
                onClick={() => handleInquire(selectedCapability.title)}
              >
                Discuss this capability
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
