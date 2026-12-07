import type { ReactNode } from 'react';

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
  children: ReactNode;
}

export interface ResultsCountProps {
  count: number;
}

export interface ToggleButtonProps {
  isOpen: boolean;
  label: string;
  onToggle: () => void;
}

export interface BoxProps {
  label: string;
  children: ReactNode;
}

export interface MovieListProps {
  movies: Movie[];
}

export interface WatchedSummaryProps {
  watched: WatchedMovie[];
}

export interface WatchedListProps {
  watched: WatchedMovie[];
}

export interface MainProps {
  children: ReactNode;
}

export interface StarRatingProps {
  maxRating?: number;
  color?: string;
  size?: number;
  className?: string;
  messages?: string[];
  defaultRating?: number;
  onChangeMovieRating?(newVal: number): void;
}

export interface StarProps {
  num: number;
  children: ReactNode;
  pressed: boolean;
  onRate(): void;
  onHoverIn(): void;
  onHoverOut(): void;
}
