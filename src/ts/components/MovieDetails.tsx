import { useEffect, useState } from 'react';
import {
  MovieDetailsSchema,
  type MovieDetails as MovieData,
  type MovieDetailsProps,
  type MovieWatched,
} from '../types';
import { API_KEY_OMDB, API_URL_OMBD } from '../config';
import { Ajax } from '../helpers';
import StarRating from './starRating';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

const MovieDetails = ({
  selectedId,
  onChangeWatched,
  onCloseMovie,
  watched,
}: MovieDetailsProps) => {
  const [movie, setMovie] = useState<MovieData | null>(null);
  const [error, setError] = useState('');
  const [userRating, setUserRating] = useState(0);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code === 'Escape') onCloseMovie();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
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
    return () => controller.abort();
  }, [selectedId]);

  useEffect(() => {
    const title = movie?.Title;
    if (!title) return;
    document.title = `Movie | ${title}`;
    return () => {
      document.title = 'usePopcorn';
    };
  }, [movie?.Title]);

  if (error) return <ErrorMessage message={error} />;
  if (!movie) return <Loader />;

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

  const movieInWatched = watched.find(m => m.imdbID === imdbID);

  const parsedDate = new Date(released);
  const isoDate = !Number.isNaN(parsedDate.getTime())
    ? `${parsedDate.getFullYear()}-${String(parsedDate.getMonth() + 1).padStart(2, '0')}-${String(parsedDate.getDate()).padStart(2, '0')}`
    : undefined;

  const handleAddToList = () => {
    onCloseMovie();
    const regex = /\d+(?:\.\d+)?(?=\D*$)/;
    const matched = runtime.match(regex)?.[0];
    const movieWatched: MovieWatched = {
      title,
      poster,
      imdbID: selectedId,
      runtime: matched ? Number(matched) : null,
      userRating,
      imdbRating: +imdbRating,
    };
    onChangeWatched(movieWatched);
  };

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
                onChangeMovieRating={setUserRating}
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

export default MovieDetails;
