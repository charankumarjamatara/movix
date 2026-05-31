"use client";
import { MovieItem } from "@/lib/omdb";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Info, ChevronLeft, ChevronRight, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useWatchlistAction } from "@/hooks/useWatchlist";

export default function HeroBanner({ movies, isLoading }: { movies?: MovieItem[], isLoading?: boolean }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inWatchlist, setInWatchlist] = useState(false);
  const { toggleWatchlist, checkInWatchlist, isProcessing } = useWatchlistAction();

  const movie = movies?.[currentIndex];

  useEffect(() => {
    if (movie) checkInWatchlist(movie.imdbID).then(setInWatchlist);
  }, [movie, checkInWatchlist]);

  useEffect(() => {
    if (!movies || movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [movies, currentIndex]);

  const handleToggleWatchlist = async () => {
    if (!movie) return;
    const newStatus = await toggleWatchlist(movie, inWatchlist);
    if (newStatus !== null) setInWatchlist(newStatus);
  };

  if (isLoading || !movies || movies.length === 0 || !movie) {
    return <div className="w-full h-[60vh] lg:h-[85vh] bg-[#1b1b1b] animate-pulse"></div>;
  }

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % movies.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);

  return (
    <div className="relative w-full min-h-[75vh] lg:min-h-[90vh] overflow-hidden bg-background group">
      {/* Background Image with Cinematic Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.imdbID}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/1920x1080?text=No+Banner"}
            alt={movie.Title}
            className="w-full h-full object-cover object-center scale-110 opacity-40 blur-2xl"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/1920x1080?text=No+Banner" }}
          />
          {/* Tonal layering: dark gradient overlays for depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60"></div>
        </motion.div>
      </AnimatePresence>

      {/* Content: Left Info + Right Poster */}
      <div className="relative z-10 flex items-center h-full min-h-[75vh] lg:min-h-[90vh] px-6 sm:px-10 lg:px-20 max-w-[1800px] mx-auto">
        <div className="w-full flex flex-col lg:flex-row items-center lg:items-center gap-8 lg:gap-16 pt-24 pb-12">

          {/* LEFT SIDE: Movie Info */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <motion.h1
              key={`title-${movie.imdbID}`}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-heading font-black text-5xl sm:text-6xl lg:text-8xl xl:text-[96px] leading-none text-white mb-6 tracking-tighter drop-shadow-2xl"
            >
              {movie.Title}
            </motion.h1>

            <motion.div
              key={`meta-${movie.imdbID}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="flex items-center justify-center lg:justify-start gap-4 text-sm sm:text-base text-[#e9bcb6] mb-8 font-medium"
            >
              <span className="text-lg font-semibold">{movie.Year}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span className="px-3 py-1 bg-accent/15 text-accent font-bold rounded text-xs tracking-widest uppercase">
                {movie.Type}
              </span>
            </motion.div>

            <motion.div
              key={`actions-${movie.imdbID}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href={`/movie/${movie.imdbID}`}
                className="flex items-center justify-center gap-2.5 bg-[#1f1f1f] text-white font-bold px-8 py-4 rounded-lg hover:bg-[#2a2a2a] transition-all w-full sm:w-auto shadow-[0_10px_30px_rgba(0,0,0,0.4)] text-sm uppercase tracking-wider"
              >
                <Info size={18} />
                <span>View Details</span>
              </Link>
              <button
                onClick={handleToggleWatchlist}
                disabled={isProcessing}
                className={`flex items-center justify-center gap-2.5 font-bold px-8 py-4 rounded-lg transition-all w-full sm:w-auto text-sm uppercase tracking-wider ${
                  inWatchlist
                    ? "bg-[#1f1f1f] text-white hover:bg-[#2a2a2a] shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
                    : "bg-gradient-to-r from-[#ffb4aa] to-[#e50914] text-white hover:shadow-[0_0_40px_rgba(229,9,20,0.4)] shadow-[0_10px_30px_rgba(229,9,20,0.3)]"
                }`}
              >
                {isProcessing ? <Loader2 size={18} className="animate-spin" /> : inWatchlist ? <Check size={18} /> : <Plus size={18} />}
                <span>{inWatchlist ? "In Watchlist" : "Add to List"}</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Poster */}
          <div className="order-1 lg:order-2 shrink-0">
            <motion.img
              key={`poster-${movie.imdbID}`}
              initial={{ x: 80, opacity: 0, scale: 0.85 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 80, damping: 15 }}
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
              alt="Poster"
              className="w-52 sm:w-64 lg:w-[340px] xl:w-[400px] aspect-[2/3] rounded-lg object-cover shadow-[0_30px_60px_rgba(0,0,0,0.8)] hover:shadow-[0_40px_80px_rgba(229,9,20,0.2)] rotate-1 hover:rotate-0 hover:scale-[1.03] transition-all duration-500"
              onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/300x450?text=No+Poster" }}
            />
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {movies.slice(0, 5).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1 rounded-full transition-all duration-300 ${i === currentIndex ? "w-8 bg-accent" : "w-4 bg-white/30 hover:bg-white/50"}`}
          />
        ))}
      </div>

      {/* Manual Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#1f1f1f]/60 hover:bg-[#1f1f1f] text-white backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-20"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#1f1f1f]/60 hover:bg-[#1f1f1f] text-white backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-20"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
