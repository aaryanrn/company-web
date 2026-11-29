import { useRef } from 'react';
import { cubicBezier, motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { Container } from '../components/layout/Container';
import { EASE_OUT, useReducedMotion } from '../hooks/useReducedMotion';

const ease = cubicBezier(...EASE_OUT);

/** One word: 25% of the base text colour until the scroll line reaches its slot, then 100%. */
function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  // Each word owns a slice of the scroll range; slices overlap a little so the sweep feels continuous.
  const start = index / total;
  const end = Math.min(1, start + 2.5 / total);
  const opacity = useTransform(progress, [start, end], [0.25, 1], { ease });
  return (
    <motion.span aria-hidden="true" style={{ opacity }} className="inline-block whitespace-pre">
      {word}
    </motion.span>
  );
}

/** Large type moment (skill B11): words light up one at a time in reading order as the section scrolls. */
export function TaglineReveal() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { lines } = siteContent.tagline;
  const sentence = lines.join(' ');

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.4'] });

  // Flatten to words with a running index so the sweep crosses line breaks in reading order.
  const words = lines.map((line) => line.split(' '));
  const total = words.reduce((n, w) => n + w.length, 0);
  let running = 0;

  return (
    <section ref={ref} className="relative bg-[var(--bg-canvas)] py-[var(--section-pad)]">
      <Container>
        <h2
          aria-label={sentence}
          className="heading-3 mx-auto max-w-[1000px] text-center text-[var(--text-primary)] md:heading-2 lg:heading-1"
        >
          {words.map((lineWords, li) => (
            <span key={li} className="block">
              {lineWords.map((word, wi) => {
                const index = running++;
                const text = wi < lineWords.length - 1 ? `${word} ` : word;
                return reduced ? (
                  <span key={wi} aria-hidden="true">
                    {text}
                  </span>
                ) : (
                  <Word key={wi} word={text} index={index} total={total} progress={scrollYProgress} />
                );
              })}
            </span>
          ))}
        </h2>
      </Container>
    </section>
  );
}
