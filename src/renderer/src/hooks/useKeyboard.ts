import { useEffect } from 'react';

interface KeyboardHandlers {
  onFlip?: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  onShuffle?: () => void;
  onVerify?: () => void;
}

export function useKeyboard(handlers: KeyboardHandlers, disabled: boolean = false) {
  useEffect(() => {
    if (disabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if an input or textarea is focused
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        if (e.key === 'Enter' && handlers.onVerify) {
          handlers.onVerify();
        }
        return;
      }

      switch (e.key) {
        case ' ':
          e.preventDefault();
          handlers.onFlip?.();
          break;
        case 'ArrowRight':
          handlers.onNext?.();
          break;
        case 'ArrowLeft':
          handlers.onPrev?.();
          break;
        case 's':
        case 'S':
          handlers.onShuffle?.();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers, disabled]);
}
