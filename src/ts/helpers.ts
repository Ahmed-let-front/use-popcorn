import { TIME_OUT_SEC } from './config';
import type { Url } from './types';

const timeOut = (s: number): { promise: Promise<never>; clear: () => void } => {
  let timerId: ReturnType<typeof setTimeout> | undefined;

  const promise = new Promise<never>((_, reject) => {
    timerId = setTimeout(() => {
      reject(new Error(`Request took too long! Timeout after ${s} second(s)`));
    }, s * 1000);
  });

  const clear = () => {
    if (timerId !== undefined) clearTimeout(timerId);
  };

  return { promise, clear };
};

export const Ajax = async (url: Url, signal?: AbortSignal) => {
  const timeout = timeOut(TIME_OUT_SEC);

  try {
    const res = await Promise.race([fetch(url, { signal }), timeout.promise]);

    if (!res.ok)
      throw new Error('Something went wrong with data fetching movies');

    const data = await res.json();
    if (data.Response === 'False') throw new Error('Movie not found');

    return data;
  } finally {
    timeout.clear();
  }
};
