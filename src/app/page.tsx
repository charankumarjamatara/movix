"use client";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";
import { useEnglishMovies, useHindiMovies, useTamilMovies, useTeluguMovies } from "@/hooks/useMovies";

export default function Home() {
  const { data: english, isLoading: englishLoading } = useEnglishMovies();
  const { data: hindi, isLoading: hindiLoading } = useHindiMovies();
  const { data: tamil, isLoading: tamilLoading } = useTamilMovies();
  const { data: telugu, isLoading: teluguLoading } = useTeluguMovies();

  return (
    <main className="min-h-screen bg-background pb-20">
      <Navbar />
      <HeroBanner movies={english} isLoading={englishLoading} />
      
      <div className="relative z-20 -mt-8 sm:-mt-12 lg:-mt-20 space-y-4">
        <MovieRow title="Latest Action Hits (English)" movies={english} isLoading={englishLoading} />
        <MovieRow title="New Releases (Telugu)" movies={telugu} isLoading={teluguLoading} />
        <MovieRow title="Trending in Hindi" movies={hindi} isLoading={hindiLoading} />
        <MovieRow title="Tamil Blockbusters" movies={tamil} isLoading={tamilLoading} />
      </div>
    </main>
  );
}
