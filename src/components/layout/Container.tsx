import type { ReactNode } from 'react';

export interface ContainerProps {
  children: ReactNode;
  variant?: 'editorial' | 'bento';
  className?: string;
}

export function Container({
  children,
  variant = 'editorial',
  className = '',
}: ContainerProps) {
  const maxWidthClass = variant === 'bento' ? 'max-w-[1280px]' : 'max-w-[1120px]';

  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${maxWidthClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
