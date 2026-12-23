import type { Movie } from './types';

import { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import Main from './components/Main';
import Box from './components/Box';
import SearchResults from './components/SearchResults';
import WatchedPanel from './components/WatchedPanel';
import useMovies from './hooks/useMovies';
import { EMPTY_MOVIES } from './config';

const App = () => {
  const [watchedOpen, setWatchedOpen] = useState(true);

  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { error, isLoading, movies } = useMovies(query, EMPTY_MOVIES);

  const trimmedQuery = query.trim();

  const noResults =
    trimmedQuery.length >= 3 && !isLoading && !error && movies.length === 0;

  const handleChangeQuery = (value: string) => {
    setQuery(value);
    setSelectedId(null);
  };

  const handleSelect = (id: string) => {
    setSelectedId(prev => (prev === id ? null : id));
    setWatchedOpen(true);
  };

  const handleCloseMovie = () => setSelectedId(null);

  return (
    <>
      <Header
        count={
          trimmedQuery.length >= 3 && !isLoading && !error
            ? movies.length
            : null
        }
        message={
          trimmedQuery.length < 3
            ? 'No search yet'
            : isLoading
              ? 'Searching…'
              : undefined
        }
      >
        <SearchBar query={query} onChangeQuery={handleChangeQuery} />
      </Header>

      <Main>
        <Box label="Search results">
          <SearchResults
            movies={movies}
            isLoading={isLoading}
            error={error}
            noResults={noResults}
            onSelect={handleSelect}
          />
        </Box>

        <Box
          label="Watched movies"
          isOpen={watchedOpen}
          onToggle={() => setWatchedOpen(open => !open)}
        >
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
