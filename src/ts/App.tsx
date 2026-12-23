import { useState } from 'react';
import type { Movie } from './types';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import Main from './components/Main';
import Box from './components/Box';
import SearchResults from './components/SearchResults';
import WatchedPanel from './components/WatchedPanel';
import useMovies from './hooks/useMovies';

const App = () => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { error, isLoading, movies } = useMovies(query, []);

  const handleChangeQuery = (value: string) => {
    setQuery(value);
    setSelectedId(null);
  };

  const handleSelect = (id: string) =>
    setSelectedId(prev => (prev === id ? null : id));

  const handleCloseMovie = () => setSelectedId(null);

  return (
    <>
      <Header
        count={query.length >= 3 && !isLoading && !error ? movies.length : null}
        message={
          query.length < 3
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
