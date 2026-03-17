
CREATE TABLE public.quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  text text NOT NULL,
  author text NOT NULL DEFAULT 'Anonym',
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.quotes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read quotes" ON public.quotes FOR SELECT TO public USING (true);
CREATE POLICY "Public insert quotes" ON public.quotes FOR INSERT TO public WITH CHECK (true);
