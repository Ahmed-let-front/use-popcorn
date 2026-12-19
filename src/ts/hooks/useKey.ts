import { useEffect } from 'react';
import type { ShortcutKey } from '../types';

const useKey = (key: ShortcutKey, action: () => void) => {
  const cleanKey = key.trim().toLowerCase();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === cleanKey) action();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [cleanKey, action]);
};

export default useKey;
