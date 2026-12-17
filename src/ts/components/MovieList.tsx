import type { MovieListProps } from '../types';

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

export default MovieList;
