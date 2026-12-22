import type { MovieListProps } from '../types';
import { MoviePoster } from './MoviePoster';

const MovieList = ({ movies, onChangeSelectedId }: MovieListProps) => {
  return (
    <ul className="list" aria-label="Movie search results">
      {movies.map(movie => (
        <li key={movie.imdbID} className="relative">
          <MoviePoster
            src={movie.Poster}
            className="w-14 h-20"
            fallbackClassName="bg-background-100 text-[11px] border border-white/50 row-span-2 w-full"
          />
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

export default MovieList;
