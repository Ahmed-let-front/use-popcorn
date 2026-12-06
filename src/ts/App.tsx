import { useState } from 'react';
import type {
  HeaderProps,
  Movie,
  MovieListProps,
  ResultsCountProps,
  SearchResultsProps,
  ToggleButtonProps,
  WatchedListProps,
  WatchedMovie,
  WatchedSummaryProps,
} from '../types';

const tempMovieData: Movie[] = [
  {
    imdbID: 'tt1375666',
    Title: 'Inception',
    Year: '2010',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
  },
  {
    imdbID: 'tt0133093',
    Title: 'The Matrix',
    Year: '1999',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
  },
  {
    imdbID: 'tt6751668',
    Title: 'Parasite',
    Year: '2019',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg',
  },
];

const tempWatchedData: WatchedMovie[] = [
  {
    imdbID: 'tt1375666',
    Title: 'Inception',
    Year: '2010',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: 'tt0088763',
    Title: 'Back to the Future',
    Year: '1985',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

const Logo = () => {
  return (
    <div className="flex-row-sm">
      <span role="img" aria-label="Popcorn logo" className="text-5xl">
        🍿
      </span>
      <h1 className="text-4xl font-semibold text-white">usePopcorn</h1>
    </div>
  );
};

const SearchBar = () => {
  const [query, setQuery] = useState('');

  return (
    <input
      aria-label="Search movies"
      className="border-none py-4 px-6 text-3xl rounded-input w-160 smooth-transition text-text bg-primary-light placeholder:text-text-dark focus:outline-none focus:shadow-search focus:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={e => setQuery(e.target.value)}
    />
  );
};

const ResultsCount = ({ count }: ResultsCountProps) => {
  return (
    <p className="text-3xl" aria-live="polite">
      Found <strong>{count}</strong> results
    </p>
  );
};

const Header = ({ resultsCount }: HeaderProps) => {
  return (
    <header
      aria-label="Site header"
      className="bg-primary rounded-card p-12 overflow-hidden"
    >
      <nav
        aria-label="Main navigation"
        className="flex justify-between items-center"
      >
        <Logo />
        <SearchBar />
        <ResultsCount count={resultsCount} />
      </nav>
    </header>
  );
};

const ToggleButton = ({ isOpen, onToggle, label }: ToggleButtonProps) => {
  return (
    <button
      className="btn-toggle"
      aria-expanded={isOpen}
      aria-label={isOpen ? `Collapse ${label}` : `Expand ${label}`}
      onClick={onToggle}
    >
      {isOpen ? '–' : '+'}
    </button>
  );
};

const MovieList = ({ movies }: MovieListProps) => {
  return (
    <ul className="list" aria-label="Movie search results">
      {movies.map(movie => (
        <li key={movie.imdbID}>
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
          <h3>{movie.Title}</h3>
          <div>
            <p>
              <span aria-hidden="true">📔</span>
              <span>{movie.Year}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

const SearchResults = ({ movies }: SearchResultsProps) => {
  const [isOpen, setIsOpen] = useState(true);

  const handleToggle = () => {
    setIsOpen(open => !open);
  };

  return (
    <section className="box" aria-label="Search results">
      <ToggleButton
        isOpen={isOpen}
        onToggle={handleToggle}
        label="search results"
      />
      {isOpen && <MovieList movies={movies} />}
    </section>
  );
};

const WatchedSummary = ({ watched }: WatchedSummaryProps) => {
  const average = (arr: number[]): number =>
    arr.reduce((acc, cur, _, arr) => acc + cur / arr.length, 0);

  const avgImdbRating = average(watched.map(movie => movie.imdbRating));
  const avgUserRating = average(watched.map(movie => movie.userRating));
  const avgRuntime = average(watched.map(movie => movie.runtime));

  return (
    <div
      role="region"
      aria-label="Watched movies summary"
      className="pt-9 px-12 pb-7 rounded-card bg-background-100 shadow-summary"
    >
      <h2 className="uppercase text-2xl mb-2">Movies you watched</h2>
      <div className="flex-row-lg text-2xl font-semibold">
        <p className="flex-row-sm">
          <span aria-hidden="true">#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p className="flex-row-sm">
          <span aria-hidden="true">⭐️</span>
          <span>{avgImdbRating}</span>
        </p>
        <p className="flex-row-sm">
          <span aria-hidden="true">🌟</span>
          <span>{avgUserRating}</span>
        </p>
        <p className="flex-row-sm">
          <span aria-hidden="true">⏳</span>
          <span>{avgRuntime} min</span>
        </p>
      </div>
    </div>
  );
};

const WatchedList = ({ watched }: WatchedListProps) => {
  return (
    <ul className="list" aria-label="Watched movies list">
      {watched.map(movie => (
        <li key={movie.imdbID}>
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
          <h3>{movie.Title}</h3>
          <div>
            <p>
              <span aria-hidden="true">⭐️</span>
              <span>{movie.imdbRating}</span>
            </p>
            <p>
              <span aria-hidden="true">🌟</span>
              <span>{movie.userRating}</span>
            </p>
            <p>
              <span aria-hidden="true">⏳</span>
              <span>{movie.runtime} min</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

const WatchedMovies = () => {
  const [watched, setWatched] = useState(tempWatchedData);
  const [isOpen, setIsOpen] = useState(true);

  const handleToggle = () => {
    setIsOpen(open => !open);
  };

  return (
    <section className="box" aria-label="Watched movies">
      <ToggleButton
        isOpen={isOpen}
        onToggle={handleToggle}
        label="watched movies"
      />
      {isOpen && (
        <>
          <WatchedSummary watched={watched} />
          <WatchedList watched={watched} />
        </>
      )}
    </section>
  );
};

const App = () => {
  const [movies, setMovies] = useState(tempMovieData);

  return (
    <>
      <Header resultsCount={movies.length} />
      <main
        aria-label="Movies workspace"
        className="mt-10 h-[calc(100vh-14.4rem)] flex gap-10 justify-center"
      >
        <SearchResults movies={movies} />
        <WatchedMovies />
      </main>
    </>
  );
};

export default App;
