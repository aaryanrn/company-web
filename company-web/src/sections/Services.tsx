import { useEffect, useRef, useState, useSyncExternalStore, type ComponentType } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Check } from '@phosphor-icons/react';
import { siteContent, type ServicePillar, type ServiceVisualKey } from '../data/siteContent';
import { Container, Section } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { HelpdeskDemo } from '../components/demos/HelpdeskDemo';
import { SpeedDemo } from '../components/demos/SpeedDemo';
import { ChatDemo } from '../components/demos/ChatDemo';
import { BackupsDemo } from '../components/demos/BackupsDemo';
import { EASE_OUT, getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';

const services = siteContent.services;

const DEMOS: Record<ServiceVisualKey, ComponentType<{ active?: boolean }>> = {
  'it-support': HelpdeskDemo,
  'custom-software': SpeedDemo,
  'ai-workflow': ChatDemo,
  'cloud-security': BackupsDemo,
};

const DESKTOP_QUERY = '(min-width: 1024px)';

function useIsDesktop(): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(DESKTOP_QUERY);
      mql.addEventListener('change', notify);
      return () => mql.removeEventListener('change', notify);
    },
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true
  );
}

interface ServicesProps {
  onSelectInterest: (value: string) => void;
}

interface PillarBlockProps {
  pillar: ServicePillar;
  index: number;
  isActive: boolean;
  /** Desktop sticky mode: tall blocks, demo lives in the sticky stage. */
  sticky: boolean;
  onActivate: (index: number) => void;
  onSelectInterest: (value: string) => void;
}

function PillarBlock({ pillar, index, isActive, sticky, onActivate, onSelectInterest }: PillarBlockProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  // Active when the block crosses the middle of the viewport.
  const atCenter = useInView(ref, { margin: '-50% 0px -50% 0px' });

  useEffect(() => {
    if (atCenter) onActivate(index);
  }, [atCenter, index, onActivate]);

  const lit = !sticky || isActive;
  const Demo = DEMOS[pillar.visualKey];
  const tone = `transition-colors duration-500 ease-[var(--ease-out)] ${
    lit ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]'
  }`;

  return (
    <li
      ref={ref}
      aria-current={sticky && isActive ? 'step' : undefined}
      className={sticky ? 'flex min-h-[80vh] flex-col justify-center' : 'py-14 first:pt-0 last:pb-0 md:py-20'}
    >
      <motion.div {...getRevealProps(reduced, 0, 24)}>
        <h3 className={`heading-3 ${tone}`}>{pillar.eyebrow}</h3>
        <p className={`body-7 mt-3 max-w-md ${lit ? 'text-[var(--text-secondary)]' : 'text-[var(--text-tertiary)]'} transition-colors duration-500 ease-[var(--ease-out)]`}>
          {pillar.title}
        </p>
        <ul className="mt-8 flex flex-col gap-3">
          {pillar.items.map((item) => (
            <li key={item} className={`body-6 flex items-start gap-3 ${tone}`}>
              <Check
                aria-hidden="true"
                weight="bold"
                className={`mt-0.5 h-4 w-4 shrink-0 ${lit ? 'text-[var(--text-secondary)]' : 'text-[var(--text-tertiary)]'}`}
              />
              {item}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={() => onSelectInterest(pillar.interestValue)}
          className="button-sm group mt-8 inline-flex min-h-11 items-center gap-2 text-[var(--text-primary)] transition-colors duration-300 ease-[var(--ease-out)] hover:text-[var(--accent-text)]"
        >
          Talk about this
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </a>
      </motion.div>

      {!sticky && (
        <motion.div {...getRevealProps(reduced, 0.1, 32)} className="mt-10 max-w-xl">
          <Demo />
        </motion.div>
      )}
    </li>
  );
}

/**
 * Services as an Apple style sticky feature scroll. Desktop: four tall text blocks on the left,
 * a sticky stage on the right that swaps to the live demo for whichever block sits mid screen.
 * Mobile and reduced motion: each pillar shows its demo inline, no sticky stage.
 */
export function Services({ onSelectInterest }: ServicesProps) {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const sticky = isDesktop && !reduced;
  const [active, setActive] = useState(0);

  return (
    <Section id="services" aria-label={services.eyebrow}>
      <Container>
        <SectionHeader label={services.eyebrow} headline={services.headline} />

        <div className={sticky ? 'grid grid-cols-12 gap-8' : ''}>
          <ol className={sticky ? 'col-span-5' : ''}>
            {services.pillars.map((pillar, index) => (
              <PillarBlock
                key={pillar.id}
                pillar={pillar}
                index={index}
                isActive={active === index}
                sticky={sticky}
                onActivate={setActive}
                onSelectInterest={onSelectInterest}
              />
            ))}
          </ol>

          {sticky && (
            <div className="col-span-7">
              <div className="sticky top-[15vh] h-[70vh]">
                {services.pillars.map((pillar, index) => {
                  const Demo = DEMOS[pillar.visualKey];
                  const isActive = active === index;
                  return (
                    <motion.div
                      key={pillar.id}
                      aria-hidden={!isActive}
                      // React 18 has no typed `inert`; an empty string sets the attribute.
                      {...({ inert: isActive ? undefined : '' } as Record<string, unknown>)}
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : index > active ? 32 : -32 }}
                      transition={{ duration: 0.6, ease: EASE_OUT }}
                      className={`absolute inset-0 flex items-center justify-center pl-8 xl:pl-16 ${
                        isActive ? '' : 'pointer-events-none'
                      }`}
                    >
                      <div className="w-full max-w-[560px]">
                        <Demo active={isActive} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
