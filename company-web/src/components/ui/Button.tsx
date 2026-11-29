import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { RollText } from './RollText';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark';
export type ButtonSize = 'sm' | 'md';

interface BaseButtonProps {
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
  /** Optional leading element, e.g. an icon. */
  leading?: ReactNode;
}

export type AnchorButtonProps = BaseButtonProps & {
  href: string;
  onClick?: () => void;
};

export type NativeButtonProps = BaseButtonProps & {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
};

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

const SECONDARY =
  'border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]';

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)] active:bg-[var(--accent-press)]',
  secondary: SECONDARY,
  ghost: 'text-[var(--text-primary)] hover:text-[var(--accent-text)] px-0',
  /** Legacy name, now identical to secondary. */
  dark: SECONDARY,
};

/* Skill B2: main buttons use 8px vertical / 12px horizontal padding; we use the md step up for touch (44px). */
const SIZE: Record<ButtonSize, string> = {
  sm: 'button-sm min-h-9 px-3 py-2',
  md: 'button-md min-h-11 px-4 py-2',
};

/**
 * Pill button with a roll-up label swap on hover (halo-lab) and a physical press.
 * Colour shifts at 300ms, transforms at 500ms on the base curve (skill B7).
 */
export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', withArrow = false, className = '', leading } = props;

  const classes = `group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full cursor-pointer transition-colors duration-300 ease-[var(--ease-out)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${
    variant === 'ghost' ? `${SIZE[size].replace(/px-\d+/, '')}` : SIZE[size]
  } ${VARIANT[variant]} ${className}`.trim();

  const content = (
    <>
      {leading}
      <RollText>{children}</RollText>
      {withArrow && (
        <ArrowUpRight
          weight="bold"
          className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (typeof props.href === 'string') {
    return (
      <a href={props.href} onClick={props.onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={props.type ?? 'button'} disabled={props.disabled} onClick={props.onClick} className={classes}>
      {content}
    </button>
  );
}
