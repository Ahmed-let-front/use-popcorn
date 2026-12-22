import type { ReactNode } from 'react';
import { z } from 'zod';

export type Url = `https://${string}` | `http://${string}`;
type PosterFallbackTag = 'div' | 'p';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: Url | 'N/A';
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
  onChangeSelectedId(pram: string): void;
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
}

export interface ErrorMessageProps {
  message: string;
}

export interface SearchBarProps {
  query: string;
  onChangeQuery(pram: string): void;
}

export interface MovieDetailsProps {
  selectedId: string;
  watched: MovieWatched[];
  onChangeWatched(pram: MovieWatched): void;
  onCloseMovie(): void;
}

export const MovieDetailsSchema = z.object({
  Title: z.string(),
  Poster: z
    .union([z.url(), z.literal('N/A')])
    .transform(val => val as Url | 'N/A'),
  Runtime: z.string(),
  imdbRating: z.string(),
  Plot: z.string(),
  Released: z.string(),
  imdbID: z.string(),
  Actors: z.string(),
  Director: z.string(),
  Genre: z.string(),
});

export interface MovieWatched {
  imdbRating: number;
  userRating: number;
  runtime: number | null;
  title: string;
  imdbID: string;
  poster: Url | 'N/A';
}

export interface WatchedProps {
  watched: MovieWatched[];
}

export interface WatchedListProps extends WatchedProps {
  onDelMovie(pram: string): void;
  onChangeSelectedId(pram: string): void;
}

export type ShortcutKey = 'Escape' | 'Enter' | 'Slash' | (string & {});

export interface WatchedPanelProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCloseMovie: () => void;
}

export interface MoviePosterProps {
  src?: string | null;
  alt?: string;
  label?: string;
  decorative?: boolean;
  fallbackAs?: PosterFallbackTag;
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
}
