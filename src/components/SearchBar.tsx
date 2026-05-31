"use client";
import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getOMDBMoviesBySearch } from "@/lib/omdb";
import Link from "next/link";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: results, isLoading } = useQuery({
    queryKey: ["search", debouncedQuery],
    queryFn: () => getOMDBMoviesBySearch(debouncedQuery, 1),
    enabled: debouncedQuery.length > 2,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setIsFocused(false);
    }
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search movies..."
          className="w-full bg-[#1f1f1f] rounded-lg py-2.5 pl-10 pr-4 text-white placeholder:text-[#888] focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all border-0"
        />
        <Search className="absolute left-3 top-3 text-[#888]" size={18} />
      </form>
      
      {isFocused && debouncedQuery.length > 2 && (
        <div className="absolute top-full mt-2 w-full bg-card rounded-xl shadow-xl overflow-hidden z-50 border border-card/40 max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-muted text-center animate-pulse">Searching...</div>
          ) : results && results.length > 0 ? (
            results.slice(0, 5).map((movie, index) => (
              <Link 
                key={`${movie.imdbID}-${index}`} 
                href={`/movie/${movie.imdbID}`}
                className="flex items-center gap-3 p-3 hover:bg-white/5 transition-colors"
                onMouseDown={(e) => e.preventDefault()} // prevent blur from firing before link click
              >
                <img 
                  src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
                  alt={movie.Title} 
                  className="w-10 h-14 object-cover rounded" 
                  onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/300x450?text=No+Poster" }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-foreground font-medium truncate">{movie.Title}</p>
                  <p className="text-muted text-sm">{movie.Year}</p>
                </div>
              </Link>
            ))
          ) : (
            <div className="p-4 text-muted text-center">No results found for "{debouncedQuery}"</div>
          )}
        </div>
      )}
    </div>
  );
}
