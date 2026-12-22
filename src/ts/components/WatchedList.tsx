import type { MovieWatched, WatchedListProps } from '../types';
import { MoviePoster } from './MoviePoster';

const WatchedList = ({
  watched,
  onDelMovie,
  onChangeSelectedId,
}: WatchedListProps) => {
  return (
    <ul className="list" aria-labelledby="watched-movies-heading">
      {watched.map((movie: MovieWatched) => (
        <li key={movie.imdbID} className="relative">
          <MoviePoster
            src={movie.poster}
            className="w-14 h-20"
            fallbackClassName="bg-background-100 border border-white/50 text-[11px] font-medium row-span-2 w-full"
          />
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
              <span>{movie.runtime ? `${movie.runtime} min` : 'N/A'}</span>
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

export default WatchedList;
