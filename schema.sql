-- Create profiles table
CREATE TABLE public.profiles (
  id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  username text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  PRIMARY KEY (id)
);

-- Create watchlist table
CREATE TABLE public.watchlist (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  movie_id text NOT NULL, -- using text because OMDB IDs are like 'tt1234567'
  title text NOT NULL,
  poster_path text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.watchlist ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profiles FOR SELECT
  USING ( true );

CREATE POLICY "Users can insert their own profile."
  ON public.profiles FOR INSERT
  WITH CHECK ( auth.uid() = id );

CREATE POLICY "Users can update own profile."
  ON public.profiles FOR UPDATE
  USING ( auth.uid() = id );

-- Watchlist Policies
CREATE POLICY "Users can view their own watchlist."
  ON public.watchlist FOR SELECT
  USING ( auth.uid() = user_id );

CREATE POLICY "Users can insert into their own watchlist."
  ON public.watchlist FOR INSERT
  WITH CHECK ( auth.uid() = user_id );

CREATE POLICY "Users can delete from their own watchlist."
  ON public.watchlist FOR DELETE
  USING ( auth.uid() = user_id );
