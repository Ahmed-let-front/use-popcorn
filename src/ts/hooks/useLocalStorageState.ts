import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { z } from 'zod';

const useLocalStorageState = <T>(
  initialState: T,
  key: string,
  schema: z.ZodType<T>,
): [T, Dispatch<SetStateAction<T>>] => {
  const [val, setVal] = useState<T>(() => {
    try {
      const storedVal = localStorage.getItem(key);
      if (storedVal === null) return initialState;

      const parsed: unknown = JSON.parse(storedVal);
      const result = schema.safeParse(parsed);

      return result.success ? result.data : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (err) {
      console.warn(`Failed to persist localStorage key "${key}":`, err);
    }
  }, [val, key]);

  return [val, setVal];
};

export default useLocalStorageState;
