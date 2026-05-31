"use client";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { useAuth } from "@/hooks/useAuth";
import { UserCircle } from "lucide-react";
import { useEffect, useState } from "react";

import Logo from "./Logo";

export default function Navbar() {
  const { user, supabase } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-[#1f1f1f]/70 backdrop-blur-2xl shadow-[0_20px_40px_rgba(0,0,0,0.5)]" : "bg-gradient-to-b from-background to-transparent pt-4"}`}>
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <Logo />
        </Link>
        <div className="flex-1 max-w-lg px-8 hidden sm:block">
          <SearchBar />
        </div>
        <div className="flex items-center gap-6">
          <Link href="/watchlist" className="text-muted hover:text-foreground font-medium transition-colors hidden sm:block">
            Watchlist
          </Link>
          {user ? (
            <button onClick={() => supabase.auth.signOut()} className="text-muted hover:text-foreground font-medium">
              Sign Out
            </button>
          ) : (
            <Link href="/login" className="flex items-center gap-2 text-foreground hover:text-accent font-medium transition-colors">
              <UserCircle size={24} />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
