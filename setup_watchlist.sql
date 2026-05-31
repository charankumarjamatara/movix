-- Run this entire script in your Supabase SQL Editor to completely fix the Watchlist issue!
-- It ensures the table exists and that you have proper security rules so data saves correctly.

-- 1. Create the Watchlist table if it doesn't already exist
CREATE TABLE IF NOT EXISTS public.watchlist (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    movie_id TEXT NOT NULL,
    title TEXT NOT NULL,
    poster_path TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.watchlist ENABLE ROW LEVEL SECURITY;

-- 3. Drop existing policies just in case to avoid conflicts
DROP POLICY IF EXISTS "Users can view their own watchlist" ON public.watchlist;
DROP POLICY IF EXISTS "Users can insert into their own watchlist" ON public.watchlist;
DROP POLICY IF EXISTS "Users can delete from their own watchlist" ON public.watchlist;

-- 4. Create proper policies to ensure reads/inserts/deletes work for logged-in users
CREATE POLICY "Users can view their own watchlist" 
ON public.watchlist FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert into their own watchlist" 
ON public.watchlist FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete from their own watchlist" 
ON public.watchlist FOR DELETE 
USING (auth.uid() = user_id);
