import { motion } from 'framer-motion';
import {
  siAnthropic,
  siCloudflare,
  siGoogle,
  siHubspot,
  siMake,
  siN8n,
  siShopify,
  siStripe,
  siVercel,
  siWordpress,
  siZapier,
} from 'simple-icons';
import { siteContent } from '../data/siteContent';
import { Container } from '../components/layout/Container';
import { getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Logo paths for the tools in siteContent.toolStrip.tools. Microsoft 365, AWS and OpenAI are not
 * in simple-icons (trademark removals), so those fall back to a mono wordmark.
 */
const ICONS: Record<string, string> = {
  'Google Workspace': siGoogle.path,
  Shopify: siShopify.path,
  WordPress: siWordpress.path,
  Cloudflare: siCloudflare.path,
  n8n: siN8n.path,
  Make: siMake.path,
  Zapier: siZapier.path,
  Anthropic: siAnthropic.path,
  Stripe: siStripe.path,
  HubSpot: siHubspot.path,
  Vercel: siVercel.path,
};

/*
 * Tools wrap in centred rows, so any count balances without filler cells.
 * Names stay in the DOM for screen readers; sighted visitors get logos only (wordmarks where
 * simple-icons has no logo). No grid lines: a quiet logo row. Hover lifts tertiary to primary ink.
 */
const CELL =
  'flex h-10 items-center justify-center text-[var(--text-tertiary)] transition-colors duration-300 ease-[var(--ease-out)] hover:text-[var(--text-primary)] md:h-12';

export function ToolGrid() {
  const reduced = useReducedMotion();
  const { label, tools } = siteContent.toolStrip;

  return (
    <section aria-labelledby="tools-label" className="relative bg-[var(--bg-canvas)] pb-28 pt-12 md:pb-40 md:pt-16">
      <Container>
        <motion.div {...getRevealProps(reduced)}>
          <p id="tools-label" className="caption-2 text-center text-[var(--text-tertiary)]">
            {label}
          </p>

          <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-14">
            {tools.map((tool) => {
              const path = ICONS[tool];
              return (
                <li key={tool} className={CELL}>
                  {path ? (
                    <>
                      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current md:h-7 md:w-7" aria-hidden="true" focusable="false">
                        <path d={path} />
                      </svg>
                      <span className="sr-only">{tool}</span>
                    </>
                  ) : (
                    <span className="title-4 whitespace-nowrap">{tool}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
