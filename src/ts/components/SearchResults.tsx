import type { SearchResultsProps } from '../types';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import MovieList from './MovieList';

const SearchResults = ({
  movies,
  isLoading,
  error,
  noResults,
  onSelect,
}: SearchResultsProps) => {
  return (
    <>
      {isLoading && <Loader />}
      {!isLoading && !error && !noResults && (
        <MovieList movies={movies} onChangeSelectedId={onSelect} />
      )}
      {noResults && (
        <p className="text-2xl absolute -translate-1/2 left-1/2 top-1/2">
          No results found
        </p>
      )}
      {error && <ErrorMessage message={error} />}
    </>
  );
};

export default SearchResults;
