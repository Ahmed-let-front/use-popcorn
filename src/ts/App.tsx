import { useEffect, useState } from 'react';
import type {
  BoxProps,
  ErrorMessageProps,
  HeaderProps,
  MainProps,
  Movie,
  MovieListProps,
  ResultsCountProps,
  SearchBarProps,
  ToggleButtonProps,
} from './types';
import { API_KEY_OMDB } from './config';
import { Ajax } from './helpers';

const Logo = () => {
  return (
    <div className="flex-row-sm shrink-0">
      <span
        role="img"
        aria-label="Popcorn logo"
        className="text-4xl md:text-5xl"
      >
        🍿
      </span>
      <h1 className="text-3xl md:text-4xl font-semibold text-white">
        usePopcorn
      </h1>
    </div>
  );
};

const SearchBar = ({ query, onChangeQuery }: SearchBarProps) => {
  return (
    <input
      aria-label="Search movies"
      className="border-none py-3 px-4 md:py-4 md:px-6 text-2xl md:text-3xl rounded-input w-full md:w-160 max-w-full smooth-transition text-text bg-primary-light placeholder:text-text-dark focus:outline-none focus:shadow-search focus:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={e => onChangeQuery(e.target.value)}
    />
  );
};

const ResultsCount = ({ count }: ResultsCountProps) => {
  return (
    <p
      className="text-2xl md:text-3xl whitespace-nowrap shrink-0"
      aria-live="polite"
    >
      Found <strong>{count}</strong> results
    </p>
  );
};

const Header = ({ children }: HeaderProps) => {
  return (
    <header
      aria-label="Site header"
      className="bg-primary rounded-card p-6 sm:p-8 md:p-12 overflow-hidden"
    >
      <nav
        aria-label="Main navigation"
        className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center md:gap-6"
      >
        <Logo />
        {children}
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

const Box = ({ label, children }: BoxProps) => {
  const [isOpen, setIsOpen] = useState(true);

  const handleToggle = () => {
    setIsOpen(open => !open);
  };

  return (
    <section className="box" aria-label={label}>
      <ToggleButton
        isOpen={isOpen}
        onToggle={handleToggle}
        label={label.toLowerCase()}
      />
      {isOpen && children}
    </section>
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
            <p className="whitespace-nowrap">
              <span aria-hidden="true">📔</span>
              <span>{movie.Year}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

const WatchedSummary = ({ watched }: any) => {
  const average = (arr: number[]): number =>
    arr.reduce((acc, cur, _, arr) => acc + cur / arr.length, 0);

  const avgImdbRating = average(watched.map((movie: any) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie: any) => movie.userRating));
  const avgRuntime = average(watched.map((movie: any) => movie.runtime));

  return (
    <div
      role="region"
      aria-label="Watched movies summary"
      className="pt-8 px-6 pb-6 sm:pt-9 sm:px-8 sm:pb-7 rounded-card bg-background-100 shadow-summary"
    >
      <h2 className="uppercase text-2xl mb-4 sm:mb-3 pr-10">
        Movies you watched
      </h2>
      <div className="flex-row-lg text-2xl font-semibold">
        <p className="flex-row-sm whitespace-nowrap">
          <span aria-hidden="true">#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p className="flex-row-sm whitespace-nowrap">
          <span aria-hidden="true">⭐️</span>
          <span>{avgImdbRating}</span>
        </p>
        <p className="flex-row-sm whitespace-nowrap">
          <span aria-hidden="true">🌟</span>
          <span>{avgUserRating}</span>
        </p>
        <p className="flex-row-sm whitespace-nowrap">
          <span aria-hidden="true">⏳</span>
          <span>{avgRuntime} min</span>
        </p>
      </div>
    </div>
  );
};

const WatchedList = ({ watched }: any) => {
  return (
    <ul className="list" aria-label="Watched movies list">
      {watched.map((movie: any) => (
        <li key={movie.imdbID}>
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
          <h3>{movie.Title}</h3>
          <div>
            <p className="whitespace-nowrap">
              <span aria-hidden="true">⭐️</span>
              <span>{movie.imdbRating}</span>
            </p>
            <p className="whitespace-nowrap">
              <span aria-hidden="true">🌟</span>
              <span>{movie.userRating}</span>
            </p>
            <p className="whitespace-nowrap">
              <span aria-hidden="true">⏳</span>
              <span>{movie.runtime} min</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

const Main = ({ children }: MainProps) => {
  return (
    <main
      aria-label="Movies workspace"
      className="mt-6 md:mt-10 min-h-[calc(100vh-14.4rem)] lg:h-[calc(100vh-14.4rem)] flex flex-col lg:flex-row gap-6 md:gap-10 items-center lg:items-stretch lg:justify-center"
    >
      {children}
    </main>
  );
};

const Loader = () => (
  <span
    role="status"
    aria-label="Loading"
    className="size-10 border-5 rounded-full border-l-transparent border-primary animate-spin absolute -translate-1/2 left-1/2 top-1/2"
  />
);

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <p
      role="alert"
      className="font-bold text-3xl absolute -translate-1/2 left-1/2 top-1/2"
    >
      {message}
    </p>
  );
};

const App = () => {
  const tempQuery = 'interstellar';

  const [movies, setMovies] = useState<Movie[] | []>([]);
  const [watched, setWatched] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState(tempQuery);

  const handleChangeQuery = (newVal: string) => {
    setQuery(newVal);
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setError('');
        const data = await Ajax(
          `http://www.omdbapi.com/?apikey=${API_KEY_OMDB}&s=${query}`,
        );
        setMovies(data.Search);
      } catch (err) {
        if (err instanceof Error) setError(err.message);
        else setError(String(err));
      } finally {
        setIsLoading(false);
      }
    };
    if (!query.length) {
      setError('');
      setMovies([]);
      return;
    }
    fetchMovies();
  }, [query]);

  return (
    <>
      <Header>
        <SearchBar query={query} onChangeQuery={handleChangeQuery} />
        <ResultsCount count={movies.length || 0} />
      </Header>

      <Main>
        <Box label="Search results">
          {isLoading && <Loader />}
          {!isLoading && !error && <MovieList movies={movies} />}
          {error && <ErrorMessage message={error} />}
        </Box>

        <Box label="Watched movies">
          <WatchedSummary watched={watched} />
          <WatchedList watched={watched} />
        </Box>
      </Main>
    </>
  );
};

export default App;
