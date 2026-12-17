import type { Movie } from '../types';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import MovieList from './MovieList';

type SearchResultsProps = {
  movies: Movie[];
  isLoading: boolean;
  error: string;
  onSelect: (id: string) => void;
};

const SearchResults = ({
  movies,
  isLoading,
  error,
  onSelect,
}: SearchResultsProps) => {
  return (
    <>
      {isLoading && <Loader />}
      {!isLoading && !error && (
        <MovieList movies={movies} onChangeSelectedId={onSelect} />
      )}
      {error && <ErrorMessage message={error} />}
    </>
  );
};

export default SearchResults;
