import type { ReactNode } from 'react';

export type Url = `https://${string}` | `http://${string}`;

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: Url;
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

export interface ErrorMessageProps {
  message: string;
}

export interface SearchBarProps {
  query: string;
  onChangeQuery(pram: string): void;
}
