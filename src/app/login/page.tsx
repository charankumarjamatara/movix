"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserCircle } from "lucide-react";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  
  const router = useRouter();
  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        alert("Success! Please check your email inbox for the confirmation link to activate your account.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push("/");
        router.refresh();
      }
    } catch (err: any) {
      // Provide more helpful error messages for the user
      let errorMsg = err.message;
      if (errorMsg === "Invalid login credentials") {
        errorMsg = "Invalid email or password. If you don't have an account, click 'Sign Up now' below.";
      } else if (errorMsg.includes("Email not confirmed")) {
        errorMsg = "Your email is not verified. Please check your inbox and click the confirmation link.";
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center px-4 relative">
      <Link href="/" className="absolute top-8 left-8 sm:left-12 hover:opacity-80 transition-opacity">
        <Logo />
      </Link>
      
      <div className="w-full max-w-md bg-card/80 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.6)]">
        <div className="text-center mb-8">
          <UserCircle size={56} className="mx-auto text-accent mb-4" strokeWidth={1.5} />
          <h2 className="text-3xl font-heading font-bold text-white mb-2">{isSignUp ? "Create an Account" : "Welcome to Movix"}</h2>
          <p className="text-muted">{isSignUp ? "Sign up to start saving your watchlist." : "Sign in to sync your watchlist across devices."}</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-100 p-4 rounded mb-6 text-sm flex gap-2">
            <span className="text-red-500 font-bold">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5 outline-none tracking-wide">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-background/50 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-accent transition-shadow placeholder:text-gray-600"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5 outline-none tracking-wide">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-background/50 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-accent transition-shadow placeholder:text-gray-600"
              placeholder="••••••••"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-red-700 text-white font-bold py-3.5 rounded transition-colors disabled:opacity-50 flex justify-center items-center mt-2 shadow-lg shadow-accent/20"
          >
            {loading ? "Processing..." : (isSignUp ? "Sign Up" : "Sign In")}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-400 border-t border-white/5 pt-6">
          {isSignUp ? "Already have an account?" : "New to Movix?"}
          <button 
            onClick={() => { setIsSignUp(!isSignUp); setError(null); }}
            className="ml-2 text-white hover:text-accent font-semibold transition-colors outline-none focus:underline"
          >
            {isSignUp ? "Sign In" : "Sign Up now"}
          </button>
        </div>
      </div>
    </div>
  );
}
