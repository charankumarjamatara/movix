"use client";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2 } from "lucide-react";

export const dynamic = "force-dynamic";

interface WatchlistItem {
  id: string;
  movie_id: string;
  title: string;
  poster_path: string;
}

export default function WatchlistPage() {
  const { user, supabase, loading } = useAuth();
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchWatchlist = async () => {
      if (user) {
        const { data } = await supabase.from("watchlist").select("*").eq("user_id", user.id).order('created_at', { ascending: false });
        if (data) setWatchlist(data);
      }
      setFetching(false);
    };
    if (!loading) fetchWatchlist();
  }, [user, loading, supabase]);

  const removeFromWatchlist = async (id: string) => {
    try {
      const { error } = await supabase.from("watchlist").delete().eq("id", id);
      if (error) throw error;
      setWatchlist(prev => prev.filter(item => item.id !== id));
    } catch (err: any) {
      console.error(err);
      alert(`Database Error: ${err.message}\nEnsure the Watchlist schema exists in Supabase.`);
    }
  };

  if (loading || fetching) return <div className="min-h-screen bg-background flex flex-col"><Navbar /><div className="flex-1 flex justify-center items-center"><div className="animate-pulse text-xl text-accent">Loading...</div></div></div>;

  if (!user) {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col justify-center items-center px-4 text-center mt-20">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">Your Watchlist is Empty</h2>
          <p className="text-muted mb-8 max-w-md">Sign in to save movies to your watchlist and access them on any device.</p>
          <Link href="/login" className="bg-accent text-white font-bold px-8 py-3 rounded hover:bg-red-700 transition-colors">
            Sign In Now
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background pb-20">
      <Navbar />
      <div className="pt-28 px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-8">My Watchlist</h1>
        
        {watchlist.length === 0 ? (
          <div className="text-center py-20 bg-card/20 rounded-2xl border border-white/5">
            <div className="text-6xl mb-6">🍿</div>
            <h3 className="text-2xl font-semibold text-white mb-3">Nothing to watch</h3>
            <p className="text-muted mb-8 max-w-sm mx-auto">You haven't added any movies to your watchlist yet.</p>
            <Link href="/" className="bg-white text-black font-bold px-8 py-3 rounded hover:bg-gray-200 transition-colors inline-block">
              Explore Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            <AnimatePresence>
            {watchlist.map(item => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative group rounded-xl overflow-hidden bg-card shrink-0 shadow-lg shadow-black/40"
              >
                <Link href={`/movie/${item.movie_id}`}>
                  <div className="aspect-[2/3] w-full relative">
                    <img 
                      src={item.poster_path !== "N/A" ? item.poster_path : "https://via.placeholder.com/300x450?text=No+Poster"} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 border border-white/10 rounded-xl"
                      onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/300x450?text=No+Poster" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <h3 className="text-white font-semibold truncate text-sm mb-3">{item.title}</h3>
                      <div className="flex justify-end">
                        <button 
                          onClick={(e) => { e.preventDefault(); removeFromWatchlist(item.id); }}
                          className="flex-1 flex justify-center py-1.5 bg-card/80 hover:bg-card border border-white/20 rounded text-red-500 hover:text-red-400 transition-colors" 
                          title="Remove"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
}
