-- Player registration now derives the category from date of birth and stores two guardians.
ALTER TABLE public.players
  ADD COLUMN IF NOT EXISTS parent_name_2 TEXT,
  ADD COLUMN IF NOT EXISTS parent_phone_2 TEXT;

-- Emergency contact is replaced by the second parent/guardian pair.
ALTER TABLE public.players
  DROP COLUMN IF EXISTS emergency_contact;

CREATE OR REPLACE FUNCTION public.player_category_for_date_of_birth(p_date_of_birth DATE)
RETURNS TEXT
LANGUAGE SQL
STABLE
AS $$
  SELECT CASE
    WHEN p_date_of_birth IS NULL THEN NULL
    WHEN EXTRACT(YEAR FROM age(CURRENT_DATE, p_date_of_birth)) <= 6 THEN 'Under 6'
    WHEN EXTRACT(YEAR FROM age(CURRENT_DATE, p_date_of_birth)) = 7 THEN 'Under 7'
    WHEN EXTRACT(YEAR FROM age(CURRENT_DATE, p_date_of_birth)) <= 9 THEN 'Under 9'
    WHEN EXTRACT(YEAR FROM age(CURRENT_DATE, p_date_of_birth)) <= 11 THEN 'Under 11'
    WHEN EXTRACT(YEAR FROM age(CURRENT_DATE, p_date_of_birth)) <= 13 THEN 'Under 13'
    WHEN EXTRACT(YEAR FROM age(CURRENT_DATE, p_date_of_birth)) <= 15 THEN 'Under 15'
    WHEN EXTRACT(YEAR FROM age(CURRENT_DATE, p_date_of_birth)) <= 17 THEN 'Under 17'
    ELSE 'Seniors'
  END;
$$;

-- Backfill existing roster records before enforcing the rule for future writes.
UPDATE public.players
SET team_category = public.player_category_for_date_of_birth(date_of_birth)
WHERE date_of_birth IS NOT NULL;

CREATE OR REPLACE FUNCTION public.assign_player_category()
RETURNS TRIGGER
LANGUAGE PLPGSQL
AS $$
BEGIN
  NEW.team_category := public.player_category_for_date_of_birth(NEW.date_of_birth);
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS assign_player_category ON public.players;
CREATE TRIGGER assign_player_category
  BEFORE INSERT OR UPDATE ON public.players
  FOR EACH ROW
  EXECUTE FUNCTION public.assign_player_category();

COMMENT ON COLUMN public.players.team_category IS
  'Automatically assigned from date_of_birth: Under 6, Under 7, Under 9, Under 11, Under 13, Under 15, Under 17, or Seniors.';
COMMENT ON FUNCTION public.player_category_for_date_of_birth(DATE) IS
  'Maps the player age on the current date to the academy category.';
