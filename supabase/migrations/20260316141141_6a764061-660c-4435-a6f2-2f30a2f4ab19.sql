
-- Poll votes: one row per vote
CREATE TABLE public.poll_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_question TEXT NOT NULL,
  team_name TEXT NOT NULL,
  voter_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Crybaby votes: one row per vote
CREATE TABLE public.crybaby_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_name TEXT NOT NULL,
  voter_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(voter_id)
);

-- Team counters for rett-i-nettet and setter-dump
CREATE TABLE public.team_counters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_name TEXT NOT NULL,
  category TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  UNIQUE(team_name, category)
);

-- Heroes nominations
CREATE TABLE public.heroes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  team TEXT NOT NULL DEFAULT 'Ukjent',
  reason TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RLS: public access (tournament weekend app, no auth)
ALTER TABLE public.poll_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crybaby_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_counters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heroes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read poll_votes" ON public.poll_votes FOR SELECT USING (true);
CREATE POLICY "Public insert poll_votes" ON public.poll_votes FOR INSERT WITH CHECK (true);

CREATE POLICY "Public read crybaby_votes" ON public.crybaby_votes FOR SELECT USING (true);
CREATE POLICY "Public insert crybaby_votes" ON public.crybaby_votes FOR INSERT WITH CHECK (true);

CREATE POLICY "Public read team_counters" ON public.team_counters FOR SELECT USING (true);
CREATE POLICY "Public insert team_counters" ON public.team_counters FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update team_counters" ON public.team_counters FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Public read heroes" ON public.heroes FOR SELECT USING (true);
CREATE POLICY "Public insert heroes" ON public.heroes FOR INSERT WITH CHECK (true);

-- DB function to increment/decrement counters atomically
CREATE OR REPLACE FUNCTION public.adjust_team_counter(
  p_team_name TEXT,
  p_category TEXT,
  p_delta INTEGER
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count INTEGER;
BEGIN
  INSERT INTO public.team_counters (team_name, category, count)
  VALUES (p_team_name, p_category, GREATEST(0, p_delta))
  ON CONFLICT (team_name, category)
  DO UPDATE SET count = GREATEST(0, team_counters.count + p_delta);
  
  SELECT count INTO new_count FROM public.team_counters
  WHERE team_name = p_team_name AND category = p_category;
  
  RETURN new_count;
END;
$$;
