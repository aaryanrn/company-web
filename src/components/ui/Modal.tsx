import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { getSpatialTransition, useReducedMotion } from '../../hooks/useReducedMotion';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, eyebrow, title, children }: ModalProps) {
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={spatialTransition}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--scrim-bg)]"
            aria-hidden="true"
          />

          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={spatialTransition}
            className="spatial-card relative z-10 max-h-[90vh] w-full max-w-[680px] overflow-y-auto p-6 sm:p-8 shadow-[var(--shadow-elevated)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                {eyebrow && (
                  <p className="text-[12px] font-medium tracking-[0.01em] text-[var(--text-secondary)]">
                    {eyebrow}
                  </p>
                )}
                <h3
                  id="modal-title"
                  className="display-heading mt-1 text-[22px] sm:text-[26px] text-[var(--text-primary)]"
                >
                  {title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail dialog"
                className="spatial-elevated flex h-9 w-9 shrink-0 items-center justify-center !rounded-full text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
