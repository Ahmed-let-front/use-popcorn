import type { ReactNode } from 'react';
import { z } from 'zod';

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
  onCloseMovie(): void;
}

export const MovieDetailsSchema = z.object({
  Title: z.string(),
  Poster: z.union([z.url(), z.literal('N/A')]),
  Runtime: z.string(),
  imdbRating: z.string(),
  Plot: z.string(),
  Released: z.string(),
  Actors: z.string(),
  Director: z.string(),
  Genre: z.string(),
});

export type MovieDetails = z.infer<typeof MovieDetailsSchema>;
