type ImageUrl = `https://${string}` | `http://${string}`;

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: ImageUrl;
}

export interface WatchedMovie extends Movie {
  runtime: number;
  imdbRating: number;
  userRating: number;
}

export interface HeaderProps {
  resultsCount: number;
}

export interface ResultsCountProps {
  count: number;
}

export interface MovieListProps {
  movies: Movie[];
}

export interface SearchResultsProps {
  movies: Movie[];
}

export interface ToggleButtonProps {
  isOpen: boolean;
  label: string;
  onToggle: () => void;
}

export interface WatchedSummaryProps {
  watched: WatchedMovie[];
}

export interface WatchedListProps {
  watched: WatchedMovie[];
}
