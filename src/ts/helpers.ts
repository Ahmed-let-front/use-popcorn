import type { ZodType } from 'zod';
import { TIME_OUT_SEC } from './config';
import type { ApiErrorShape, Url } from './types';

export const Ajax = async <T, E extends ApiErrorShape = ApiErrorShape>(
  url: Url,
  schema: ZodType<T>,
  externalSignal?: AbortSignal,
  errSchema?: ZodType<E>,
  errMsg = 'Something went wrong',
) => {
  const controller = new AbortController();

  const onAbort = () => {
    controller.abort();
  };

  if (externalSignal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  externalSignal?.addEventListener('abort', onAbort, { once: true });

  let timedOut = false;
  const timerId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIME_OUT_SEC * 1000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(errMsg);

    const data: unknown = await res.json();

    if (errSchema) {
      const parsedError = errSchema.safeParse(data);
      if (parsedError.success) {
        throw new Error(parsedError.data.Error ?? errMsg);
      }
    }

    const parsedData = schema.safeParse(data);
    if (!parsedData.success) throw new Error(errMsg);
    return parsedData.data;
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

export const isHttpPosterUrl = (value: string): boolean => {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
};
