import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { APPLE_EASE, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { HeroWorkflowPreview } from '../components/visuals/HeroWorkflowPreview';

export function Hero() {
  const reducedMotion = useReducedMotion();

  const motionProps = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: APPLE_EASE },
        };

  return (
    <section id="top" className="bg-white pt-16 pb-24 md:pt-24 md:pb-36">
      <Container variant="bento">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <motion.p
            {...motionProps(0)}
            className="text-[13px] font-medium tracking-[0.01em] text-[#6E6E73]"
          >
            {siteContent.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...motionProps(0.06)}
            className="display-heading mt-4 text-[42px] sm:text-[58px] md:text-[68px] text-[#1D1D1F]"
          >
            {siteContent.hero.headline}
          </motion.h1>

          <motion.p
            {...motionProps(0.12)}
            className="prose-measure mx-auto mt-6 text-[17px] md:text-[19px] text-[#6E6E73]"
          >
            {siteContent.hero.subheadline}
          </motion.p>

          <motion.div
            {...motionProps(0.18)}
            className="mt-8 flex flex-wrap items-center justify-center gap-5"
          >
            <Button href={siteContent.hero.primaryCta.href} variant="primary" size="lg">
              {siteContent.hero.primaryCta.label}
            </Button>
            <Button
              href={siteContent.hero.secondaryCta.href}
              variant="text"
              size="lg"
              withChevron
            >
              {siteContent.hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <motion.div {...motionProps(0.24)}>
          <HeroWorkflowPreview />
        </motion.div>
      </Container>
    </section>
  );
}
