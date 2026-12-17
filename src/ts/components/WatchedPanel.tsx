import { useState } from 'react';
import type { MovieWatched } from '../types';
import MovieDetails from './MovieDetails';
import WatchedSummary from './WatchedSummary';
import WatchedList from './WatchedList';

type WatchedPanelProps = {
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCloseMovie: () => void;
};

const WatchedPanel = ({
  selectedId,
  onSelect,
  onCloseMovie,
}: WatchedPanelProps) => {
  const [watched, setWatched] = useState<MovieWatched[]>([]);

  const addWatched = (movie: MovieWatched) =>
    setWatched(prev => [...prev, movie]);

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
