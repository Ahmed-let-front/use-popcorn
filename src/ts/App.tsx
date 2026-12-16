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
  type MovieWatched,
  type ResultsCountProps,
  type SearchBarProps,
  type ToggleButtonProps,
  type WatchedListProps,
  type WatchedProps,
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
    <div role="search" className="w-full md:w-160 max-w-full">
      <label htmlFor="movie-search" className="sr-only">
        Search movies
      </label>
      <input
        id="movie-search"
        className="border-none py-3 px-4 md:py-4 md:px-6 text-2xl md:text-3xl rounded-input w-full smooth-transition text-text bg-primary-light placeholder:text-text-dark focus:outline-none focus:shadow-search focus:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        type="search"
        placeholder="Search movies..."
        value={query}
        onChange={e => onChangeQuery(e.target.value)}
      />
    </div>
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
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center md:gap-6">
        <Logo />
        {children}
      </div>
    </header>
  );
};

const ToggleButton = ({
  isOpen,
  onToggle,
  label,
  controlsId,
}: ToggleButtonProps & { controlsId: string }) => {
  return (
    <button
      type="button"
      className="btn-circle absolute top-3 right-3 h-9 sm:h-10 bg-background-900 text-text text-2xl z-10"
      aria-expanded={isOpen}
      aria-controls={isOpen ? controlsId : undefined}
      aria-label={isOpen ? `Collapse ${label}` : `Expand ${label}`}
      onClick={onToggle}
    >
      {isOpen ? '–' : '+'}
    </button>
  );
};

const Box = ({ label, children }: BoxProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const slug = label.toLowerCase().replace(/\s+/g, '-');
  const headingId = `${slug}-title`;
  const contentId = `${slug}-content`;

  const handleToggle = () => {
    setIsOpen(open => !open);
  };

  return (
    <section
      className="w-full max-w-2xl max-h-125 flex-none lg:max-h-none bg-background-500 rounded-card overflow-auto relative"
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="sr-only">
        {label}
      </h2>
      <ToggleButton
        isOpen={isOpen}
        onToggle={handleToggle}
        label={label.toLowerCase()}
        controlsId={contentId}
      />
      {isOpen && <div id={contentId}>{children}</div>}
    </section>
  );
};

const MovieList = ({ movies, onChangeSelectedId }: MovieListProps) => {
  return (
    <ul className="list" aria-label="Movie search results">
      {movies.map(movie => (
        <li key={movie.imdbID} className="relative">
          <img src={movie.Poster} alt="" />
          <h3>
            <button
              type="button"
              className="text-left cursor-pointer after:absolute after:inset-0"
              onClick={() => onChangeSelectedId(movie.imdbID)}
            >
              {movie.Title}
            </button>
          </h3>
          <p className="whitespace-nowrap">
            <span aria-hidden="true">📔</span>
            <span className="sr-only">Release year: </span>
            <span>{movie.Year}</span>
          </p>
        </li>
      ))}
    </ul>
  );
};

const WatchedSummary = ({ watched }: WatchedProps) => {
  const average = (arr: number[]): number =>
    +arr.reduce((acc, cur, _, arr) => acc + cur / arr.length, 0).toFixed(2);

  const avgImdbRating = average(
    watched.map((movie: MovieWatched) => movie.imdbRating),
  );
  const avgUserRating = average(
    watched.map((movie: MovieWatched) => movie.userRating),
  );
  const avgRuntime = average(
    watched.map(movie => movie.runtime).filter((r): r is number => r !== null),
  );
  return (
    <section className="pt-8 px-6 pb-6 sm:pt-9 sm:px-8 sm:pb-7 rounded-card bg-background-100 shadow-summary">
      <h3
        className="uppercase text-2xl mb-4 sm:mb-3 pr-10"
        id="watched-movies-heading"
      >
        Movies you watched
      </h3>
      <div className="flex-row-lg text-2xl font-semibold">
        <p className="flex-row-sm whitespace-nowrap">
          <span aria-hidden="true">#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p className="flex-row-sm whitespace-nowrap">
          <span aria-hidden="true">⭐️</span>
          <span className="sr-only">Average IMDb rating: </span>
          <span>{avgImdbRating}</span>
        </p>
        <p className="flex-row-sm whitespace-nowrap">
          <span aria-hidden="true">🌟</span>
          <span className="sr-only">Average user rating: </span>
          <span>{avgUserRating}</span>
        </p>
        <p className="flex-row-sm whitespace-nowrap">
          <span aria-hidden="true">⏳</span>
          <span className="sr-only">Average runtime: </span>
          <span>{avgRuntime} min</span>
        </p>
      </div>
    </section>
  );
};

const WatchedList = ({
  watched,
  onDelMovie,
  onChangeSelectedId,
}: WatchedListProps) => {
  return (
    <ul className="list" aria-labelledby="watched-movies-heading">
      {watched.map((movie: MovieWatched) => (
        <li key={movie.imdbID} className="relative">
          <img src={movie.poster} alt="" />
          <h4>
            <button
              type="button"
              className="text-left cursor-pointer after:absolute after:inset-0 after:content-['']"
              onClick={() => onChangeSelectedId(movie.imdbID)}
            >
              {movie.title}
            </button>
          </h4>
          <div className="relative">
            <p className="whitespace-nowrap">
              <span aria-hidden="true">⭐️</span>
              <span className="sr-only">IMDb rating: </span>
              <span>{movie.imdbRating}</span>
            </p>
            <p className="whitespace-nowrap">
              <span aria-hidden="true">🌟</span>
              <span className="sr-only">Your rating: </span>
              <span>{movie.userRating}</span>
            </p>
            <p className="whitespace-nowrap">
              <span aria-hidden="true">⏳</span>
              <span className="sr-only">Runtime: </span>
              <span>
                {movie.runtime !== null ? `${movie.runtime} min` : 'N/A'}
              </span>
            </p>
            <button
              type="button"
              className="btn-circle smooth-transition absolute -right-15 z-10 h-7 bg-red text-background-900 text-sm hover:bg-red/80 transition-colors"
              aria-label={`Delete ${movie.title}`}
              onClick={() => onDelMovie(movie.imdbID)}
            >
              X
            </button>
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
    className="size-10 border-5 rounded-full border-l-transparent border-primary animate-spin absolute -translate-1/2 left-1/2 top-1/2"
  >
    <span className="sr-only">Loading...</span>
  </span>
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

const MovieDetails = ({
  selectedId,
  onChangeWatched,
  onCloseMovie,
  watched,
}: MovieDetailsProps) => {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [userRating, setUserRating] = useState(0);
  const [error, setError] = useState('');

  const handleChangeUserRating = (newVal: number) => {
    setUserRating(newVal);
  };

  const handleAddToList = () => {
    onCloseMovie();
    const regex = /\d+(?:\.\d+)?(?=\D*$)/;
    const matched = runtime.match(regex)?.[0];
    const movieWatched: MovieWatched = {
      title: title,
      poster: poster,
      imdbID: selectedId,
      runtime: matched ? Number(matched) : null,
      userRating: userRating,
      imdbRating: +imdbRating,
    };
    onChangeWatched(movieWatched);
  };

  useEffect(() => {
    const callBack = (e: KeyboardEvent) => {
      if (e.code === 'Escape') onCloseMovie();
    };

    document.addEventListener('keydown', callBack);

    return () => {
      document.removeEventListener('keydown', callBack);
    };
  }, [onCloseMovie]);

  useEffect(() => {
    const controller = new AbortController();

    const getMovieDetails = async () => {
      try {
        const data = await Ajax(
          `${API_URL_OMBD}/?apikey=${API_KEY_OMDB}&i=${selectedId}`,
          controller.signal,
        );
        const result = MovieDetailsSchema.safeParse(data);
        if (!result.success) {
          setError('Failed to load movie details');
          return;
        }
        setMovie(result.data);
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      }
    };
    getMovieDetails();
    return () => {
      controller.abort();
    };
  }, [selectedId]);

  useEffect(() => {
    const title = movie?.Title;
    if (!title) return;
    else document.title = `Movie | ${title}`;
    return () => {
      document.title = 'usePopcorn';
    };
  }, [movie?.Title]);

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!movie) {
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
    imdbID,
    Director: director,
    Genre: genre,
  } = movie;

  const movieInWatched = watched.find(movie => movie.imdbID === imdbID);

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
          <h3
            className="text-3xl sm:text-4xl mb-1.5 leading-tight"
            id="movie-title"
          >
            {title}
          </h3>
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
        <div className="bg-background-100 rounded-[0.9rem] py-[2rem] px-[2.4rem] mb-[0.8rem] font-semibold flex flex-col items-center gap-[2.4rem]">
          {movieInWatched ? (
            <p>
              You rated with movie {movieInWatched.userRating}
              <span aria-hidden="true">⭐️</span>
            </p>
          ) : (
            <>
              <StarRating
                maxRating={10}
                size={24}
                onChangeMovieRating={handleChangeUserRating}
              />
              {userRating > 0 && (
                <button
                  type="button"
                  onClick={handleAddToList}
                  className="w-full bg-primary hover:bg-primary-light text-white font-bold text-2xl py-4 px-6 rounded-full border-none cursor-pointer smooth-transition"
                >
                  + Add to list
                </button>
              )}
            </>
          )}
        </div>

        <p className="italic">{plot}</p>

        <footer>
          <p>Starring {actors}</p>
          <p>Directed by {director}</p>
        </footer>
      </div>
    </article>
  );
};

const App = () => {
  const [movies, setMovies] = useState<Movie[] | []>([]);
  const [watched, setWatched] = useState<MovieWatched[] | []>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<null | string>(null);

  const handleChangeQuery = (newVal: string) => setQuery(newVal);

  const handleCloseMovie = () => setSelectedId(null);

  const handleChangeSelectedId = (newVal: string) => {
    if (selectedId === newVal) setSelectedId(null);
    else setSelectedId(newVal);
  };

  const handleChangeWatched = (newMovie: MovieWatched) =>
    setWatched(prev => [...prev, newMovie]);

  const handleDelMovie = (movieId: string) => {
    setWatched(prev => {
      return prev.filter(movie => movie.imdbID !== movieId);
    });
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setError('');
        handleCloseMovie();
        const data = await Ajax(
          `${API_URL_OMBD}/?apikey=${API_KEY_OMDB}&s=${query}`,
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
    if (query.length < 3) {
      setError('');
      setMovies([]);
      return;
    }
    fetchMovies();

    return () => {
      controller.abort();
    };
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
              onChangeWatched={handleChangeWatched}
              onCloseMovie={handleCloseMovie}
              watched={watched}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedList
                watched={watched}
                onDelMovie={handleDelMovie}
                onChangeSelectedId={handleChangeSelectedId}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
};

export default App;
