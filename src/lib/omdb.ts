const OMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || "6268761c";
const BASE_URL = 'https://www.omdbapi.com';

export interface MovieItem {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OMDBResponse {
  Search?: MovieItem[];
  totalResults?: string;
  Response: "True" | "False";
  Error?: string;
}

export interface MovieDetail {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: { Source: string; Value: string }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}

export const getOMDBMoviesBySearch = async (query: string, page: number = 1, year?: number): Promise<MovieItem[]> => {
  if (!query) return [];
  const yearParam = year ? `&y=${year}` : '';
  const res = await fetch(`${BASE_URL}/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}&type=movie${yearParam}&page=${page}`);
  const data: OMDBResponse = await res.json();
  const results = data.Search || [];
  
  // OMDB API sometimes returns duplicates, which crashes React keys. Filter unique ones.
  const uniqueResults = results.filter((value, index, self) =>
    index === self.findIndex((t) => t.imdbID === value.imdbID)
  );
  
  return uniqueResults.slice(0, 10); // Strictly show only the past 10 unique movies
};

export const getOMDBMovieDetails = async (id: string): Promise<MovieDetail | null> => {
  const res = await fetch(`${BASE_URL}/?apikey=${OMDB_API_KEY}&i=${id}&plot=full`);
  const data = await res.json();
  if (data.Response === "False") return null;
  return data;
};

// Language-specific queries using keywords that reliably return 2025/2026 results from OMDB
export const getEnglishMovies = async () => {
  const res = await getOMDBMoviesBySearch("mission", 1, 2025);
  return res.length ? res : getOMDBMoviesBySearch("night", 1, 2024);
};
export const getHindiMovies = async () => {
  const res = await getOMDBMoviesBySearch("love", 1, 2025);
  return res.length ? res : getOMDBMoviesBySearch("dil", 1, 2024);
};
export const getTamilMovies = async () => {
  const res = await getOMDBMoviesBySearch("king", 1, 2025);
  return res.length ? res : getOMDBMoviesBySearch("raja", 1, 2024);
};
export const getTeluguMovies = async () => {
  const res = await getOMDBMoviesBySearch("war", 1, 2025);
  return res.length ? res : getOMDBMoviesBySearch("hero", 1, 2024);
};
