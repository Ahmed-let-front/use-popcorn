import type { MovieWatched, WatchedPanelProps } from '../types';
import MovieDetails from './MovieDetails';
import WatchedSummary from './WatchedSummary';
import WatchedList from './WatchedList';
import useLocalStorageState from '../hooks/useLoacalStorageState';

const WatchedPanel = ({
  selectedId,
  onSelect,
  onCloseMovie,
}: WatchedPanelProps) => {
  const [watched, setWatched] = useLocalStorageState<MovieWatched[]>(
    [],
    'WatchedList',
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
