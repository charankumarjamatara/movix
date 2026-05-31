"use client";
import { useState, useCallback } from "react";
import { createClient } from "@/lib/supabaseClient";
import { useAuth } from "./useAuth";
import { MovieItem } from "@/lib/omdb";

export function useWatchlistAction() {
  const { user } = useAuth();
  const supabase = createClient();
  const [isProcessing, setIsProcessing] = useState(false);

  const checkInWatchlist = useCallback(async (movieId: string) => {
    if (!user) return false;
    const { data } = await supabase
      .from("watchlist")
      .select("id")
      .eq("user_id", user.id)
      .eq("movie_id", movieId)
      .single();
    return !!data;
  }, [user, supabase]);

  const toggleWatchlist = async (movie: MovieItem, inWatchlist: boolean) => {
    if (!user) {
      alert("Please sign in to manage your watchlist.");
      return null; // Return null to indicate no state change
    }

    setIsProcessing(true);
    let errorMsg = null;
    let newStatus = inWatchlist;

    try {
      if (inWatchlist) {
        const { error } = await supabase
          .from("watchlist")
          .delete()
          .eq("user_id", user.id)
          .eq("movie_id", movie.imdbID);
        
        if (error) throw error;
        newStatus = false;
      } else {
        const { error } = await supabase
          .from("watchlist")
          .insert({
            user_id: user.id,
            movie_id: movie.imdbID,
            title: movie.Title,
            poster_path: movie.Poster
          });
        
        if (error) throw error;
        newStatus = true;
      }
    } catch (err: any) {
      console.error("Watchlist Error:", err);
      alert(`Database Error: ${err.message}\nMake sure you have run the schema.sql in your Supabase SQL Editor to create the Watchlist table.`);
      errorMsg = err.message;
    } finally {
      setIsProcessing(false);
    }

    return newStatus;
  };

  return { toggleWatchlist, checkInWatchlist, isProcessing };
}
