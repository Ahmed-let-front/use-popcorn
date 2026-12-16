import { TIME_OUT_SEC } from './config';
import type { Url } from './types';

const timeOut = (s: number): Promise<never> =>
  new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error(`Request took too long! Timeout after ${s} second(s)`));
    }, s * 1000);
  });

export const Ajax = async (url: Url, signal?: AbortSignal) => {
  const res = await Promise.race([
    fetch(url, { signal }),
    timeOut(TIME_OUT_SEC),
  ]);
  if (!res.ok)
    throw new Error('Something went wrong with data fetching movies');
  const data = await res.json();
  if (data.Response === 'False') throw new Error('Movie not found');
  return data;
};
