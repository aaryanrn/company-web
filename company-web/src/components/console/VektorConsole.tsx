import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Gauge, Headset, Lightning, ShieldCheck, type Icon } from '@phosphor-icons/react';
import { EASE_OUT, useReducedMotion } from '../../hooks/useReducedMotion';
import { AutomationsPanel, SecurityPanel, SupportPanel, WebsitePanel } from './panels';

interface Tab {
  id: string;
  label: string;
  icon: Icon;
  Panel: (props: { reduced: boolean }) => JSX.Element;
}

const TABS: readonly Tab[] = [
  { id: 'support', label: 'Support', icon: Headset, Panel: SupportPanel },
  { id: 'website', label: 'Website', icon: Gauge, Panel: WebsitePanel },
  { id: 'automations', label: 'Automations', icon: Lightning, Panel: AutomationsPanel },
  { id: 'security', label: 'Security', icon: ShieldCheck, Panel: SecurityPanel },
];

const CYCLE_MS = 4200;
const MAX_TILT = 6;

/** Springy tilt toward the cursor, fine pointers only. Returns motion values for rotateX / rotateY. */
function useCursorTilt(ref: React.RefObject<HTMLElement>, enabled: boolean) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 120, damping: 18, mass: 0.6 });
  const rotateY = useSpring(ry, { stiffness: 120, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fine.matches) return;

    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
      ry.set(dx * MAX_TILT);
      rx.set(-dy * MAX_TILT);
    };
    const reset = () => {
      rx.set(0);
      ry.set(0);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', reset);
    };
  }, [enabled, ref, rx, ry]);

  return { rotateX, rotateY };
}

/**
 * The hero's product visual: a small "Vektor console" window that shows real work happening.
 * Tabs auto cycle until the visitor picks one. Reduced motion: no cycling, no tilt, static panels.
 */
export function VektorConsole() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(rootRef, { amount: 0.3 });
  const cycling = !reduced && !pinned && inView;
  const { rotateX, rotateY } = useCursorTilt(rootRef, !reduced);

  useEffect(() => {
    if (!cycling) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % TABS.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [cycling, active]);

  const select = useCallback((i: number, focus = false) => {
    setPinned(true);
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next: Record<string, number> = {
      ArrowDown: (active + 1) % TABS.length,
      ArrowRight: (active + 1) % TABS.length,
      ArrowUp: (active - 1 + TABS.length) % TABS.length,
      ArrowLeft: (active - 1 + TABS.length) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    select(next[e.key], true);
  };

  const { Panel } = TABS[active];

  return (
    <div ref={rootRef} className="[perspective:1400px]">
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] shadow-[inset_0_1px_0_var(--border-subtle),0_40px_80px_-32px_color-mix(in_srgb,var(--text-primary)_22%,transparent),0_12px_24px_-12px_color-mix(in_srgb,var(--text-primary)_10%,transparent)] [html[data-palette=night]_&]:shadow-[inset_0_1px_0_var(--border-subtle)]"
      >
        {/* Title bar */}
        <div className="relative flex h-11 items-center px-4">
          <div className="flex gap-2" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-3 w-3 rounded-full border border-[var(--border-default)] bg-[var(--bg-elevated)]" />
            ))}
          </div>
          <p className="caption-4 absolute inset-x-0 text-center text-[var(--text-secondary)]">Vektor console</p>
          <span className="caption-5 ml-auto flex items-center gap-1.5 text-[var(--text-tertiary)]">
            <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--status-success)]" />
            Live
          </span>
        </div>
        <span aria-hidden="true" className="rule" />

        <div className="flex">
          {/* Sidebar */}
          <div
            role="tablist"
            aria-label="Console views"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex w-14 shrink-0 flex-col gap-1 bg-[var(--bg-surface)] p-2 sm:w-44 sm:p-3"
          >
            <p className="caption-5 hidden px-2 pb-2 pt-1 text-[var(--text-tertiary)] sm:block">Workspace</p>
            {TABS.map((tab, i) => {
              const selected = i === active;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`console-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="console-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={`relative flex h-10 cursor-pointer items-center justify-center gap-2.5 rounded-lg px-2 transition-colors duration-300 ease-[var(--ease-out)] sm:justify-start sm:px-3 ${
                    selected
                      ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                      : 'text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={reduced ? undefined : 'console-tab-indicator'}
                      aria-hidden="true"
                      className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-[var(--accent)]"
                      transition={{ duration: 0.4, ease: EASE_OUT }}
                    />
                  )}
                  <TabIcon weight={selected ? 'fill' : 'regular'} className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span className="caption-1 sr-only sm:not-sr-only">{tab.label}</span>
                  {selected && cycling && (
                    <motion.span
                      key={`progress-${active}`}
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1 hidden h-px origin-left bg-[var(--border-strong)] sm:block"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            id="console-panel"
            role="tabpanel"
            aria-labelledby={`console-tab-${TABS[active].id}`}
            aria-live="off"
            className="relative h-[380px] min-w-0 flex-1 overflow-hidden p-4 sm:h-[356px] sm:p-6"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                className="h-full"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduced ? 0.15 : 0.3, ease: EASE_OUT }}
              >
                <Panel reduced={reduced} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
      <p className="caption-5 mt-4 text-right text-[var(--text-tertiary)]">Demo data</p>
    </div>
  );
}
