import { motion } from 'framer-motion';
import { CalendarCheck, ChatCircleText, Flag, Key, ShieldCheck, User, type Icon } from '@phosphor-icons/react';
import { siteContent, type TrustIconKey } from '../data/siteContent';
import { getRevealProps, useReducedMotion } from '../hooks/useReducedMotion';
import { Container, Section } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';

const ICONS: Record<TrustIconKey, Icon> = {
  clock: CalendarCheck,
  reply: ChatCircleText,
  person: User,
  key: Key,
  shield: ShieldCheck,
  milestone: Flag,
};

/** Why us: six short promises as calm cards in a three by two grid. */
export function OffshoreAnswers() {
  const { trust } = siteContent;
  const reduced = useReducedMotion();

  return (
    <Section id="trust">
      <Container>
        <SectionHeader label={trust.eyebrow} headline={trust.headline} subheadline={trust.subheadline || undefined} />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {trust.items.map((item, i) => {
            const ItemIcon = ICONS[item.icon];
            return (
              <motion.li
                key={item.title}
                {...getRevealProps(reduced, (i % 3) * 0.08 + Math.floor(i / 3) * 0.12, 24)}
                className="flex flex-col rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-8 lg:p-10"
              >
                <ItemIcon aria-hidden="true" className="h-7 w-7 text-[var(--text-secondary)]" />
                <h3 className="title-1 mt-12 text-[var(--text-primary)]">{item.title}</h3>
                <p className="body-3 mt-2 text-[var(--text-secondary)]">{item.body}</p>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
