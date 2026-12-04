type ImageUrl = `https://${string}` | `http://${string}`;

export interface BaseMovie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: ImageUrl;
}

export interface TempMoviesData extends BaseMovie {}

export interface TempWatchedData extends BaseMovie {
  runtime: number;
  imdbRating: number;
  userRating: number;
}
