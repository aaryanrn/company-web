import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { getSpatialTransition, useReducedMotion } from '../../hooks/useReducedMotion';

export type ButtonVariant = 'primary' | 'secondary' | 'text';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withChevron?: boolean;
  className?: string;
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

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'rounded-full bg-[var(--accent-primary)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)] shadow-[var(--glass-specular),var(--shadow-card)] font-medium transition-colors duration-200',
  secondary:
    'spatial-elevated !rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-hover)] font-medium transition-colors duration-200',
  text:
    'text-[var(--accent-text)] hover:opacity-85 font-medium transition-opacity duration-200 group',
};

const SIZE_CLASSES: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: {
    sm: 'h-9 px-4 text-[13px]',
    md: 'h-11 px-6 text-[15px]',
    lg: 'h-12 px-7 text-[16px]',
  },
  secondary: {
    sm: 'h-9 px-4 text-[13px]',
    md: 'h-11 px-6 text-[15px]',
    lg: 'h-12 px-7 text-[16px]',
  },
  text: {
    sm: 'text-[14px]',
    md: 'text-[16px]',
    lg: 'text-[17px]',
  },
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    withChevron = false,
    className = '',
  } = props;
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);

  const baseClasses = `inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[variant][size]} ${className}`.trim();

  const motionInteractions =
    reducedMotion || variant === 'text'
      ? {}
      : {
          whileHover: { scale: 1.02 },
          whileTap: { scale: 0.985 },
          transition: spatialTransition,
        };

  const content = (
    <>
      <span>{children}</span>
      {withChevron && (
        <ChevronRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (typeof props.href === 'string') {
    return (
      <motion.a
        href={props.href}
        onClick={props.onClick}
        className={baseClasses}
        {...motionInteractions}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      className={baseClasses}
      {...motionInteractions}
    >
      {content}
    </motion.button>
  );
}
