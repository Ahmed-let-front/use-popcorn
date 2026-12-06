import { useState } from 'react';
import type { TempMoviesData, TempWatchedData } from '../types';

const tempMovieData: TempMoviesData[] = [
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

const tempWatchedData: TempWatchedData[] = [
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

const average = (arr: number[]): number =>
  arr.reduce((acc, cur, _, arr) => acc + cur / arr.length, 0);

const App = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState(tempMovieData);
  const [watched, setWatched] = useState(tempWatchedData);
  const [isOpen1, setIsOpen1] = useState(true);
  const [isOpen2, setIsOpen2] = useState(true);

  const avgImdbRating = average(watched.map(movie => movie.imdbRating));
  const avgUserRating = average(watched.map(movie => movie.userRating));
  const avgRuntime = average(watched.map(movie => movie.runtime));

  return (
    <>
      <header
        aria-label="Site header"
        className="bg-primary rounded-card p-12 overflow-hidden"
      >
        <nav
          aria-label="Main navigation"
          className="flex justify-between items-center"
        >
          <div className="flex-row-sm">
            <span role="img" aria-label="Popcorn logo" className="text-5xl">
              🍿
            </span>
            <h1 className="text-4xl font-semibold text-white">usePopcorn</h1>
          </div>
          <input
            aria-label="Search movies"
            className="border-none py-4 px-6 text-3xl rounded-input w-160 smooth-transition text-text bg-primary-light placeholder:text-text-dark focus:outline-none focus:shadow-search focus:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <p className="text-3xl" aria-live="polite">
            Found <strong>{movies.length}</strong> results
          </p>
        </nav>
      </header>

      <main
        aria-label="Movies workspace"
        className="mt-10 h-[calc(100vh-14.4rem)] flex gap-10 justify-center"
      >
        <section className="box" aria-label="Search results">
          <button
            className="btn-toggle"
            aria-expanded={isOpen1}
            aria-label={
              isOpen1 ? 'Collapse search results' : 'Expand search results'
            }
            onClick={() => setIsOpen1(open => !open)}
          >
            {isOpen1 ? '–' : '+'}
          </button>
          {isOpen1 && (
            <ul className="list" aria-label="Movie search results">
              {movies?.map(movie => (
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
          )}
        </section>

        <section className="box" aria-label="Watched movies">
          <button
            className="btn-toggle"
            aria-expanded={isOpen2}
            aria-label={
              isOpen2 ? 'Collapse watched movies' : 'Expand watched movies'
            }
            onClick={() => setIsOpen2(open => !open)}
          >
            {isOpen2 ? '–' : '+'}
          </button>
          {isOpen2 && (
            <>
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
            </>
          )}
        </section>
      </main>
    </>
  );
};

export default App;
