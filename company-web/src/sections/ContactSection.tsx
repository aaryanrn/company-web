import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';
import { Container, Section } from '../components/layout/Container';
import { CalendarCard } from '../components/contact/CalendarCard';
import { ContactForm } from '../components/contact/ContactForm';

export interface ContactSectionProps {
  selectedInterest: string;
  onSelectInterest: (value: string) => void;
}

/** The closing hero: one big line, one small line, then a single card with calendar and form. */
export function ContactSection({ selectedInterest, onSelectInterest }: ContactSectionProps) {
  const { contact } = siteContent;
  const reduced = useReducedMotion();

  return (
    <Section id="contact">
      <Container>
        <motion.header {...getRevealProps(reduced, 0, 32)} className="mx-auto max-w-3xl text-center">
          <p className="caption-1 text-[var(--text-tertiary)]">{contact.eyebrow}</p>
          <h2 className="heading-3 mt-4 text-[var(--text-primary)] md:heading-1 lg:heading-1-lg">{contact.headline}</h2>
          <p className="body-7 mx-auto mt-6 max-w-lg text-[var(--text-secondary)]">{contact.subheadline}</p>
        </motion.header>

        <motion.div
          {...getRevealProps(reduced, 0.08, 32)}
          className="mt-16 grid overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] md:mt-20 lg:grid-cols-12"
        >
          <div className="p-6 md:p-10 lg:col-span-5">
            <CalendarCard />
          </div>
          <div className="border-t border-[var(--border-subtle)] p-6 md:p-10 lg:col-span-7 lg:border-l lg:border-t-0">
            <ContactForm selectedInterest={selectedInterest} onSelectInterest={onSelectInterest} />
          </div>
        </motion.div>

        <p className="caption-2 mt-8 text-center text-[var(--text-tertiary)]">{contact.promises.join(' · ')}</p>
      </Container>
    </Section>
  );
}
