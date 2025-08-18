-- Fix the function search path security issue
CREATE OR REPLACE FUNCTION public.update_book_timestamp()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  UPDATE public.books 
  SET updated_at = now() 
  WHERE id = COALESCE(NEW.book_id, OLD.book_id);
  RETURN COALESCE(NEW, OLD);
END;
$$;