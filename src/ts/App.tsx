import { useEffect, useState } from 'react';
import {
  MovieDetailsSchema,
  type BoxProps,
  type ErrorMessageProps,
  type HeaderProps,
  type MainProps,
  type Movie,
  type MovieDetails,
  type MovieDetailsProps,
  type MovieListProps,
  type ResultsCountProps,
  type SearchBarProps,
  type ToggleButtonProps,
} from './types';
import { API_KEY_OMDB, API_URL_OMBD } from './config';
import { Ajax } from './helpers';
import StarRating from './components/starRating';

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
      className="btn-circle absolute top-3 right-3 h-9 sm:h-10 bg-background-900 text-text text-2xl z-10"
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
    <section
      className="w-full max-w-2xl max-h-125 flex-none lg:max-h-none bg-background-500 rounded-card overflow-auto relative"
      aria-label={label}
    >
      <ToggleButton
        isOpen={isOpen}
        onToggle={handleToggle}
        label={label.toLowerCase()}
      />
      {isOpen && children}
    </section>
  );
};

const MovieList = ({ movies, onChangeSelectedId }: MovieListProps) => {
  return (
    <ul className="list" aria-label="Movie search results">
      {movies.map(movie => (
        <li key={movie.imdbID} onClick={() => onChangeSelectedId(movie.imdbID)}>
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

const MovieDetails = ({ selectedId, onCloseMovie }: MovieDetailsProps) => {
  const [movie, setMovie] = useState<MovieDetails | null>(null);

  useEffect(() => {
    const getMovieDetails = async () => {
      const data = await Ajax(
        `${API_URL_OMBD}/?apikey=${API_KEY_OMDB}&i=${selectedId}`,
      );
      const result = MovieDetailsSchema.safeParse(data);
      if (!result.success) return;
      setMovie(result.data);
    };
    getMovieDetails();
  }, [selectedId]);

  if (!movie) {
    console.log(movie);
    return <Loader />;
  }

  const {
    Title: title,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;

  const parsedDate = new Date(released);
  const isoDate = !Number.isNaN(parsedDate.getTime())
    ? `${parsedDate.getFullYear()}-${String(parsedDate.getMonth() + 1).padStart(2, '0')}-${String(parsedDate.getDate()).padStart(2, '0')}`
    : undefined;

  return (
    <article
      className="leading-snug text-xl sm:text-2xl"
      aria-labelledby="movie-title"
    >
      <header className="flex flex-col sm:flex-row">
        <button
          type="button"
          className="btn-circle absolute top-2.5 left-2.5 h-10 sm:h-12 bg-white text-background-500 shadow-back font-sans text-3xl sm:text-4xl z-10 flex items-center justify-center"
          onClick={onCloseMovie}
          aria-label="Close movie details"
        >
          &larr;
        </button>

        <img
          src={poster}
          alt={`Poster of ${title} movie`}
          className="w-full sm:w-1/3"
        />

        <div className="w-full py-6 px-6 sm:py-10 sm:px-12 bg-background-100 flex flex-col gap-4 sm:gap-6">
          <h2
            className="text-3xl sm:text-4xl mb-1.5 leading-tight"
            id="movie-title"
          >
            {title}
          </h2>
          <p>
            <time dateTime={isoDate}>{released}</time> &bull; {runtime}
          </p>
          <p>{genre}</p>
          <p>
            <span aria-hidden="true">⭐️</span>
            {imdbRating} IMDb rating
          </p>
        </div>
      </header>

      <div className="p-6 sm:p-10 lg:p-16 flex flex-col gap-5 sm:gap-6">
        <div className="bg-background-100 rounded-[0.9rem] py-[2rem] px-[2.4rem] mb-[0.8rem] font-semibold flex gap-[2.4rem]">
          <StarRating maxRating={10} size={24} />
        </div>
        <p>
          <em>{plot}</em>
        </p>
        <p>Starring {actors}</p>
        <footer>
          <p>Directed by {director}</p>
        </footer>
      </div>
    </article>
  );
};

const App = () => {
  const [movies, setMovies] = useState<Movie[] | []>([]);
  const [watched, setWatched] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<null | string>(null);

  const handleChangeQuery = (newVal: string) => {
    setQuery(newVal);
  };

  const handleChangeSelectedId = (newVal: string) => {
    if (!newVal) return;
    if (selectedId === newVal) setSelectedId('');
    else setSelectedId(newVal);
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setError('');
        const data = await Ajax(
          `${API_URL_OMBD}/?apikey=${API_KEY_OMDB}&s=${query}`,
        );
        setMovies(data.Search);
      } catch (err) {
        if (err instanceof Error) setError(err.message);
        else setError(String(err));
      } finally {
        setIsLoading(false);
      }
    };
    if (query.length < 3) {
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
          {!isLoading && !error && (
            <MovieList
              movies={movies}
              onChangeSelectedId={handleChangeSelectedId}
            />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>

        <Box label="Watched movies">
          {selectedId ? (
            <MovieDetails
              key={selectedId}
              selectedId={selectedId}
              onCloseMovie={() => setSelectedId('')}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedList watched={watched} />
            </>
          )}
        </Box>
      </Main>
    </>
  );
};

export default App;
