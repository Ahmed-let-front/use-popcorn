import { useEffect, useRef, useState } from 'react';
import { API_KEY_OMDB, API_URL_OMBD } from '../config';
import { Ajax } from '../helpers';

const useMovies = <T>(query: string, initState: T) => {
  const initRef = useRef(initState);
  const [movies, setMovies] = useState<T>(initRef.current);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  initRef.current = initState;

  useEffect(() => {
    if (query.length < 3) {
      setIsLoading(false);
      setError('');
      setMovies(initRef.current);
      return;
    }

    const controller = new AbortController();

    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setError('');
        const data = await Ajax(
          `${API_URL_OMBD}/?apikey=${API_KEY_OMDB}&s=${encodeURIComponent(query)}`,
          controller.signal,
        );
        setMovies(data.Search);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchMovies();

    return () => controller.abort();
  }, [query]);

  return { isLoading, error, movies };
};
export default useMovies;
