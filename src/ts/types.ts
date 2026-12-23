import type { ReactNode } from 'react';
import { z } from 'zod';

export type Url = `https://${string}` | `http://${string}`;
type PosterFallbackTag = 'div' | 'p';
export type ApiErrorShape = { Error?: string };

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: Url | 'N/A';
}

export interface HeaderProps {
  children: ReactNode;
  count: number | null;
  message?: string;
}

export interface ToggleButtonProps {
  isOpen: boolean;
  label: string;
  controlsId: string;
  onToggle: () => void;
}

export interface BoxProps {
  label: string;
  children: ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
}

export interface MovieListProps {
  movies: Movie[];
  onChangeSelectedId(param: string): void;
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
  onChangeQuery(param: string): void;
}

export interface MovieDetailsProps {
  selectedId: string;
  watched: MovieWatched[];
  onChangeWatched(param: MovieWatched): void;
  onCloseMovie(): void;
}

const isHttpPosterUrl = (value: string): boolean => {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
};

const SafePosterSchema = z.union([
  z
    .url()
    .refine(isHttpPosterUrl, 'Poster must use http or https')
    .transform(val => val as Url | 'N/A'),
  z.literal('N/A'),
]);

export const MovieDetailsSchema = z.object({
  Title: z.string(),
  Poster: SafePosterSchema.transform(val => val as Url | 'N/A'),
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
  imdbRating: number | string;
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
  onDelMovie(param: string): void;
  onChangeSelectedId(param: string): void;
}

export type ShortcutKey = 'Escape' | 'Enter';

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

export const MovieWatchedSchema = z.object({
  imdbRating: z.union([z.number(), z.literal('N/A')]),
  userRating: z.number(),
  runtime: z.number().nullable(),
  title: z.string(),
  imdbID: z.string(),
  poster: SafePosterSchema,
});

export const WatchedListSchema = z.array(MovieWatchedSchema);

export const MovieSearchItemSchema = z
  .object({
    Title: z.string(),
    Year: z.string(),
    imdbID: z.string(),
    Poster: SafePosterSchema,
  });

export const MovieSearchResponseSchema = z.object({
  Search: z.array(MovieSearchItemSchema),
  totalResults: z.string().optional(),
  Response: z.literal('True'),
});

export const OmdbErrorSchema = z.object({
  Response: z.literal('False'),
  Error: z.string().trim().min(1).optional(),
});

export interface SearchResultsProps {
  movies: Movie[];
  isLoading: boolean;
  error: string;
  noResults: boolean;
  onSelect: (id: string) => void;
}
