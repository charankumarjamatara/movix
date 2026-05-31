"use client";
import { useMovieDetails } from "@/hooks/useMovies";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import { useParams } from "next/navigation";
import { Plus, Check, Star, Clock, Calendar, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useWatchlistAction } from "@/hooks/useWatchlist";

export const dynamic = "force-dynamic";

export default function MovieDetails() {
  const params = useParams();
  const id = params.id as string;
  const { data: movie, isLoading } = useMovieDetails(id);
  const [inWatchlist, setInWatchlist] = useState(false);
  const { toggleWatchlist, checkInWatchlist, isProcessing } = useWatchlistAction();

  useEffect(() => {
    if (movie) checkInWatchlist(movie.imdbID).then(setInWatchlist);
  }, [movie, checkInWatchlist]);

  const handleToggleWatchlist = async () => {
    if (!movie) return;
    const newStatus = await toggleWatchlist(movie, inWatchlist);
    if (newStatus !== null) setInWatchlist(newStatus);
  };

  if (isLoading) return <div className="min-h-screen bg-background flex flex-col items-center"><Navbar /><div className="flex-1 flex justify-center items-center mt-32"><div className="animate-pulse text-muted text-xl">Loading movie details...</div></div></div>;
  if (!movie) return <div className="min-h-screen bg-background flex flex-col items-center"><Navbar /><div className="flex-1 flex justify-center items-center mt-32 text-xl text-muted">Movie not found</div></div>;

  return (
    <main className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <div className="relative w-full min-h-[70vh] lg:min-h-[85vh] overflow-hidden pt-20">
        <div className="absolute inset-0 top-0">
          <img 
            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/1920x1080?text=No+Backdrop"} 
            alt={movie.Title}
            className="w-full h-full object-cover filter blur-3xl scale-110 opacity-30 brightness-90"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/1920x1080?text=No+Backdrop" }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-transparent"></div>
        <div className="relative flex items-center px-4 sm:px-6 lg:px-16 py-10 lg:py-20 max-w-screen-2xl mx-auto h-full min-h-[60vh] lg:min-h-[70vh]">
          <div className="flex flex-col md:flex-row gap-8 lg:gap-14 items-center md:items-start w-full z-10">
            <img 
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"} 
              alt={movie.Title}
              className="w-56 md:w-72 lg:w-96 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] ring-1 ring-black/5 shrink-0"
              onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/300x450?text=No+Poster" }}
            />
            
            <div className="flex-1 text-center md:text-left mt-4 md:mt-0">
              <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-7xl text-foreground mb-2 lg:mb-4 drop-shadow-sm">
                {movie.Title} <span className="text-muted font-normal text-3xl sm:text-4xl hidden lg:inline pt-2">({movie.Year})</span>
              </h1>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 text-sm sm:text-base text-muted mb-6 font-medium">
                <span className="flex items-center gap-1 text-yellow-500 font-bold"><Star fill="currentColor" size={18} /> {movie.imdbRating}</span>
                <span className="text-slate-300">•</span>
                <span className="px-2 border border-slate-300 rounded text-xs py-0.5">{movie.Rated}</span>
                <span className="text-slate-300">•</span>
                <span className="flex items-center gap-1"><Clock size={16} />{movie.Runtime}</span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="text-accent">{movie.Genre}</span>
              </div>
              
              <p className="text-slate-600 text-base lg:text-lg max-w-4xl leading-relaxed mb-8 drop-shadow-sm font-medium">
                {movie.Plot}
              </p>
              
              {/* Streaming Availability */}
              <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3 bg-[#1b1b1b] p-6 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.3)] text-sm">
                <span className="font-semibold text-foreground tracking-wide">AVAILABLE NEXT ON:</span>
                <span className="px-3 py-1 bg-background text-primary font-bold rounded-md">NETFLIX</span>
                <span className="px-3 py-1 bg-background text-primary font-bold rounded-md">PRIME</span>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-8">
                <button 
                  onClick={handleToggleWatchlist}
                  disabled={isProcessing}
                  className={`flex items-center justify-center gap-2 font-bold px-8 py-3.5 rounded-lg transition-all w-full sm:w-auto shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${inWatchlist ? "bg-card text-foreground hover:bg-[#2a2a2a]" : "bg-gradient-to-br from-primary to-accent text-white hover:saturate-150"}`}
                >
                  {isProcessing ? <Loader2 size={20} className="animate-spin" /> : inWatchlist ? <Check size={20} /> : <Plus size={20} />}
                  <span>{inWatchlist ? "In Watchlist" : "Add to Watchlist"}</span>
                </button>
              </div>

              <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-sm text-left bg-[#1b1b1b] p-8 rounded-lg shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                <div>
                  <h4 className="text-muted mb-1 text-xs uppercase tracking-wider font-semibold">Director</h4>
                  <p className="text-foreground font-medium">{movie.Director}</p>
                </div>
                <div>
                  <h4 className="text-muted mb-1 text-xs uppercase tracking-wider font-semibold">Writer</h4>
                  <p className="text-foreground font-medium">{movie.Writer}</p>
                </div>
                <div className="col-span-2">
                  <h4 className="text-muted mb-1 text-xs uppercase tracking-wider font-semibold">Cast</h4>
                  <p className="text-foreground font-medium">{movie.Actors}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
