import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

const useLocalStorageState = <T>(
  initialState: T,
  key: string,
): [T, Dispatch<SetStateAction<T>>] => {
  const [val, setVal] = useState<T>(() => {
    try {
      const storedVal = localStorage.getItem(key);
      return storedVal ? (JSON.parse(storedVal) as T) : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(val));
  }, [val, key]);

  return [val, setVal];
};

export default useLocalStorageState;
