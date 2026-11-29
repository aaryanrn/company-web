import type { ReactNode } from 'react';

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[var(--container)] px-5 sm:px-8 ${className}`.trim()}>{children}</div>
  );
}

export interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
}

/** Standard vertical rhythm for every page section. */
export function Section({ id, children, className = '', ...rest }: SectionProps) {
  return (
    <section id={id} className={`relative py-[var(--section-pad)] ${className}`.trim()} {...rest}>
      {children}
    </section>
  );
}
