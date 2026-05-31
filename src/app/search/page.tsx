"use client";
import Navbar from "@/components/Navbar";
import MovieCard from "@/components/MovieCard";
import { useSearchMovies } from "@/hooks/useMovies";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const { data: movies, isLoading } = useSearchMovies(query);

  return (
    <div className="pt-28 px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto">
      <h1 className="text-3xl font-heading font-bold text-white mb-8">
        Search Results for <span className="text-accent">"{query}"</span>
      </h1>
      
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="aspect-[2/3] w-full bg-card rounded-xl animate-pulse" />
          ))}
        </div>
      ) : !movies || movies.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted text-xl mb-4">No movies found.</p>
          <p className="text-gray-500">Try adjusting your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {movies.map(movie => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <Navbar />
      <Suspense fallback={<div className="pt-28 text-center text-muted">Loading search...</div>}>
        <SearchContent />
      </Suspense>
    </main>
  );
}
