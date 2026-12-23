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
  onDelMovie(pram: string): void;
  onChangeSelectedId(pram: string): void;
}

export type ShortcutKey = 'Escape' | 'Enter' | (string & {});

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

export const movieWatchedSchema = z.object({
  imdbRating: z.union([z.number(), z.string()]),
  userRating: z.number(),
  runtime: z.number().nullable(),
  title: z.string(),
  imdbID: z.string(),
  poster: SafePosterSchema,
});

export const watchedListSchema = z.array(movieWatchedSchema);

export type watchedList = z.infer<typeof watchedListSchema>;

export const movieSearchItemSchema = z
  .object({
    Title: z.string(),
    Year: z.string(),
    imdbID: z.string(),
    Type: z.string(),
    Poster: SafePosterSchema,
  })
  .transform(item => ({
    imdbID: item.imdbID,
    Title: item.Title,
    Year: item.Year,
    Poster: item.Poster,
  }));

export const movieSearchResponseSchema = z.object({
  Search: z.array(movieSearchItemSchema),
  totalResults: z.string().optional(),
  Response: z.literal('True'),
});

export const omdbErrorSchema = z.object({
  Response: z.literal('False'),
  Error: z.string().trim().min(1).optional(),
});

export interface SearchResultsProps {
  movies: Movie[];
  isLoading: boolean;
  error: string;
  onSelect: (id: string) => void;
}
