import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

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
    'rounded-full bg-[#0066CC] text-white hover:bg-[#0077ED] active:scale-[0.99] font-medium transition-all duration-200',
  secondary:
    'rounded-full bg-white text-[#1D1D1F] border border-[rgba(0,0,0,0.12)] hover:bg-[#F5F5F7] active:scale-[0.99] font-medium transition-all duration-200',
  text:
    'text-[#0066CC] hover:text-[#0077ED] font-medium transition-colors duration-200 group',
};

const SIZE_CLASSES: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: {
    sm: 'h-8 px-4 text-[13px]',
    md: 'h-11 px-6 text-[15px]',
    lg: 'h-12 px-7 text-[16px]',
  },
  secondary: {
    sm: 'h-8 px-4 text-[13px]',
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

  const baseClasses = `inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[variant][size]} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {withChevron && (
        <ChevronRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (typeof props.href === 'string') {
    return (
      <a href={props.href} onClick={props.onClick} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      className={baseClasses}
    >
      {content}
    </button>
  );
}
