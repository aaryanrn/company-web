import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';

export function Manifesto() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="manifesto" className="bg-black py-24 md:py-36 text-[#F5F5F7]">
      <Container variant="editorial">
        <SectionHeader
          eyebrow={siteContent.manifesto.eyebrow}
          headline={siteContent.manifesto.headline}
          theme="dark"
        />

        <div className="mt-14 divide-y divide-[rgba(255,255,255,0.12)] border-y border-[rgba(255,255,255,0.12)]">
          {siteContent.manifesto.principles.map((item, idx) => (
            <motion.div
              key={item.index}
              {...getRevealProps(reducedMotion, idx * 0.06)}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
            >
              <div className="md:col-span-5 flex items-baseline gap-4">
                <span className="text-[13px] font-medium text-[#86868B] tabular-metric">
                  {item.index}
                </span>
                <h3 className="display-heading text-[24px] sm:text-[28px] text-[#F5F5F7]">
                  {item.statement}
                </h3>
              </div>
              <p className="prose-measure text-[17px] leading-[1.5] text-[#86868B] md:col-span-7">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
