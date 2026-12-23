import { average, toValidNumbers } from '../helpers';
import type { MovieWatched, WatchedProps } from '../types';

const WatchedSummary = ({ watched }: WatchedProps) => {
  const avgImdbRating = average(
    toValidNumbers(watched.map((movie: MovieWatched) => movie.imdbRating)),
  );
  const avgUserRating = average(
    toValidNumbers(watched.map((movie: MovieWatched) => movie.userRating)),
  );
  const avgRuntime = average(
    toValidNumbers(watched.map((movie: MovieWatched) => movie.runtime)),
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
          <span>{avgRuntime === 'N/A' ? 'N/A' : `${avgRuntime} min`}</span>
        </p>
      </div>
    </section>
  );
};

export default WatchedSummary;
