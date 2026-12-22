import { TIME_OUT_SEC } from './config';
import type { Url } from './types';

export const Ajax = async (url: Url, externalSignal?: AbortSignal) => {
  const controller = new AbortController();

  const onAbort = () => {
    controller.abort();
  };

  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener('abort', onAbort, { once: true });
  }

  let timedOut = false;
  const timerId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIME_OUT_SEC * 1000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok)
      throw new Error('Something went wrong with data fetching movies');

    const data = await res.json();
    if (data.Response === 'False') throw new Error(data.Error);
    return data;
  } catch (err) {
    if (timedOut && !externalSignal?.aborted) {
      throw new Error(
        `Request took too long! Timeout after ${TIME_OUT_SEC} second(s)`,
      );
    }
    throw err;
  } finally {
    clearTimeout(timerId);
    externalSignal?.removeEventListener('abort', onAbort);
  }
};

export const average = (arr: number[]): number | 'N/A' => {
  if (arr.length === 0) return 'N/A';
  return +arr.reduce((acc, cur, _, a) => acc + cur / a.length, 0).toFixed(2);
};
export const toValidNumbers = (
  values: Array<number | 'N/A' | null | undefined | string>,
) =>
  values.filter(
    (v): v is number => typeof v === 'number' && Number.isFinite(v),
  );
