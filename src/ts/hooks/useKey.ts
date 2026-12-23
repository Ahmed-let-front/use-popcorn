import { useEffect, useRef } from 'react';
import type { ShortcutKey } from '../types';

const useKey = (key: ShortcutKey, action: () => void) => {
  const cleanKey = key.trim().toLowerCase();
  const actionRef = useRef(action);

  useEffect(() => {
    actionRef.current = action;
  }, [action]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!e.key) return;
      if (e.key.toLowerCase() === cleanKey) {
        actionRef.current();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [cleanKey]);
};

export default useKey;
