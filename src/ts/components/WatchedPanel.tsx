import {
  watchedListSchema,
  type MovieWatched,
  type WatchedPanelProps,
} from '../types';
import MovieDetails from './MovieDetails';
import WatchedSummary from './WatchedSummary';
import WatchedList from './WatchedList';
import useLocalStorageState from '../hooks/useLocalStorageState';

const WatchedPanel = ({
  selectedId,
  onSelect,
  onCloseMovie,
}: WatchedPanelProps) => {
  const [watched, setWatched] = useLocalStorageState<MovieWatched[]>(
    [],
    'WatchedList',
    watchedListSchema,
  );

  const addWatched = (movie: MovieWatched) => {
    setWatched(prev => [...prev, movie]);
  };

  const removeWatched = (id: string) =>
    setWatched(prev => prev.filter(movie => movie.imdbID !== id));

  if (selectedId) {
    return (
      <MovieDetails
        key={selectedId}
        selectedId={selectedId}
        onChangeWatched={addWatched}
        onCloseMovie={onCloseMovie}
        watched={watched}
      />
    );
  }

  return (
    <>
      <WatchedSummary watched={watched} />
      <WatchedList
        watched={watched}
        onDelMovie={removeWatched}
        onChangeSelectedId={onSelect}
      />
    </>
  );
};

export default WatchedPanel;
