"use client";
import { useRef } from "react";
import { MovieItem } from "@/lib/omdb";
import MovieCard from "./MovieCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MovieRowProps {
  title: string;
  movies?: MovieItem[];
  isLoading?: boolean;
}

export default function MovieRow({ title, movies, isLoading }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth + 100 : scrollLeft + clientWidth - 100;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  if (isLoading) {
    return (
      <div className="mb-12 relative z-10 w-full max-w-screen-2xl mx-auto">
        <h2 className="text-2xl font-heading font-semibold mb-4 px-4 sm:px-6 lg:px-8 text-white">{title}</h2>
        <div className="flex gap-4 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-36 sm:w-48 lg:w-56 aspect-[2/3] shrink-0 bg-card rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!movies || movies.length === 0) return null;

  return (
    <div className="mb-10 lg:mb-14 relative group z-10 w-full max-w-screen-2xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-6 px-4 sm:px-6 lg:px-8 text-foreground tracking-tight">{title}</h2>
      
      <div className="relative">
        <button 
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-0 w-14 bg-gradient-to-r from-background to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-start pl-2 cursor-pointer disabled:opacity-0"
        >
          <ChevronLeft size={36} className="text-white drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" />
        </button>
        
        <div 
          ref={rowRef}
          className="flex gap-4 px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-hide snap-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => (
            <div key={movie.imdbID} className="w-36 sm:w-48 lg:w-56 shrink-0 snap-start">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
        
        <button 
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-0 w-14 bg-gradient-to-l from-background to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end pr-2 cursor-pointer disabled:opacity-0"
        >
          <ChevronRight size={36} className="text-white drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" />
        </button>
      </div>
      
      {/* Hide native scrollbar for webkit browsers */}
      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
      `}} />
    </div>
  );
}
