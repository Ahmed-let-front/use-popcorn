import type { SearchBarProps } from '../types';

const SearchBar = ({ query, onChangeQuery }: SearchBarProps) => {
  return (
    <div role="search" className="w-full md:w-160 max-w-full">
      <label htmlFor="movie-search" className="sr-only">
        Search movies
      </label>
      <input
        id="movie-search"
        className="border-none py-3 px-4 md:py-4 md:px-6 text-2xl md:text-3xl rounded-input w-full smooth-transition text-text bg-primary-light placeholder:text-text-dark focus:outline-none focus:shadow-search focus:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white font-bold"
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={e => onChangeQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
