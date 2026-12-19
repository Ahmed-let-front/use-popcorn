import { useEffect, useRef } from 'react';
import type { SearchBarProps } from '../types';

const SearchBar = ({ query, onChangeQuery }: SearchBarProps) => {
  const inputEl = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputEl.current?.focus();
  }, []);

  useEffect(() => {
    const callBack = (e: KeyboardEvent) => {
      if (e.code === 'Enter' && document.activeElement !== inputEl.current) {
        inputEl.current?.focus();
        onChangeQuery('');
      }
    };
    document.addEventListener('keydown', callBack);
    return () => {
      document.removeEventListener('keydown', callBack);
    };
  }, [onChangeQuery]);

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
        ref={inputEl}
      />
    </div>
  );
};

export default SearchBar;
