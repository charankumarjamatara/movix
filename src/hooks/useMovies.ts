import { useQuery } from '@tanstack/react-query';
import { 
  getEnglishMovies, 
  getHindiMovies, 
  getTamilMovies, 
  getTeluguMovies,
  getOMDBMoviesBySearch, 
  getOMDBMovieDetails 
} from '@/lib/omdb';

export const useEnglishMovies = () => {
  return useQuery({
    queryKey: ['english'],
    queryFn: getEnglishMovies,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};

export const useHindiMovies = () => {
  return useQuery({
    queryKey: ['hindi'],
    queryFn: getHindiMovies,
    staleTime: 1000 * 60 * 60,
  });
};

export const useTamilMovies = () => {
  return useQuery({
    queryKey: ['tamil'],
    queryFn: getTamilMovies,
    staleTime: 1000 * 60 * 60,
  });
};

export const useTeluguMovies = () => {
  return useQuery({
    queryKey: ['telugu'],
    queryFn: getTeluguMovies,
    staleTime: 1000 * 60 * 60,
  });
};

export const useSearchMovies = (query: string) => {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => getOMDBMoviesBySearch(query, 1),
    enabled: !!query,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useMovieDetails = (id: string) => {
  return useQuery({
    queryKey: ['movie', id],
    queryFn: () => getOMDBMovieDetails(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 60,
  });
};
