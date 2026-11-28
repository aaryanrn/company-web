import { useEffect, useState } from 'react';

export interface ScrollPosition {
  y: number;
  isScrolled: boolean;
}

export function useScrollPosition(threshold = 12): ScrollPosition {
  const [position, setPosition] = useState<ScrollPosition>({
    y: 0,
    isScrolled: false,
  });

  useEffect(() => {
    const updatePosition = (): void => {
      const currentY = window.scrollY;
      setPosition({
        y: currentY,
        isScrolled: currentY > threshold,
      });
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    return () => window.removeEventListener('scroll', updatePosition);
  }, [threshold]);

  return position;
}
