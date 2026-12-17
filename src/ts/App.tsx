import { useEffect, useState } from 'react';
import type { Movie } from './types';
import { API_KEY_OMDB, API_URL_OMBD } from './config';
import { Ajax } from './helpers';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import Main from './components/Main';
import Box from './components/Box';
import SearchResults from './components/SearchResults';
import WatchedPanel from './components/WatchedPanel';

const App = () => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (query.length < 3) {
      setError('');
      setMovies([]);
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
        setIsLoading(false);
      }
    };

    fetchMovies();
    return () => controller.abort();
  }, [query]);

  const handleChangeQuery = (value: string) => {
    setQuery(value);
    setSelectedId(null);
  };

  const handleSelect = (id: string) =>
    setSelectedId(prev => (prev === id ? null : id));

  const handleCloseMovie = () => setSelectedId(null);

  return (
    <>
      <Header count={movies.length}>
        <SearchBar query={query} onChangeQuery={handleChangeQuery} />
      </Header>

      <Main>
        <Box label="Search results">
          <SearchResults
            movies={movies}
            isLoading={isLoading}
            error={error}
            onSelect={handleSelect}
          />
        </Box>

        <Box label="Watched movies">
          <WatchedPanel
            selectedId={selectedId}
            onSelect={handleSelect}
            onCloseMovie={handleCloseMovie}
          />
        </Box>
      </Main>
    </>
  );
};

export default App;
