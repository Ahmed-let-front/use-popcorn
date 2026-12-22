import { useEffect, useRef, useState } from 'react';
import type { z } from 'zod';
import { API_KEY_OMDB, API_URL_OMBD } from '../config';
import { Ajax } from '../helpers';

const useMovie = <T>(
  selectedId: string,
  initState: T | null,
  schema: z.ZodType<T>,
) => {
  const initialRef = useRef(initState);
  const [movie, setMovie] = useState<T | null>(initialRef.current);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const schemaRef = useRef(schema);
  schemaRef.current = schema;
  initialRef.current = initState;

  useEffect(() => {
    if (!selectedId) {
      setMovie(initialRef.current);
      setError('');
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();

    const getMovieDetails = async () => {
      try {
        setIsLoading(true);
        setError('');
        const data = await Ajax(
          `${API_URL_OMBD}/?apikey=${API_KEY_OMDB}&i=${encodeURIComponent(selectedId)}`,
          controller.signal,
        );
        const result = schemaRef.current.safeParse(data);
        if (!result.success) {
          setError('Failed to load movie details');
          setMovie(initialRef.current);
          return;
        }
        setMovie(result.data);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : String(err));
          setMovie(initialRef.current);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    getMovieDetails();
    return () => controller.abort();
  }, [selectedId]);

  return { error, movie, isLoading };
};

export default useMovie;
