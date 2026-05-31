"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Play } from "lucide-react";
import { MovieItem } from "@/lib/omdb";

export default function MovieCard({ movie }: { movie: MovieItem }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.2 }}
      className="relative group rounded-md overflow-hidden bg-[#1f1f1f] shrink-0 shadow-[0_15px_30px_rgba(0,0,0,0.6)] cursor-pointer border-0"
    >
      <Link href={`/movie/${movie.imdbID}`}>
        <div className="aspect-[2/3] w-full relative">
          <img 
            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
            alt={movie.Title} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/300x450?text=No+Poster" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <h3 className="text-white font-semibold truncate text-sm mb-1">{movie.Title}</h3>
            <div className="flex items-center justify-between">
              <span className="text-white text-xs font-semibold">{movie.Year}</span>
              <div className="flex gap-2">
                <button 
                  className="p-1.5 bg-accent/90 hover:bg-accent rounded-full text-white transition-colors" 
                  title="Add to Watchlist"
                  onClick={(e) => {
                    e.preventDefault();
                    // Basic add to watchlist block here (could be extracted, handled natively in page via detail navigation)
                  }}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
