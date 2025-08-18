-- Add missing columns to entries table for enhanced functionality
ALTER TABLE public.entries ADD COLUMN IF NOT EXISTS time TIME DEFAULT CURRENT_TIME;
ALTER TABLE public.entries ADD COLUMN IF NOT EXISTS image_url TEXT;
ALTER TABLE public.entries ADD COLUMN IF NOT EXISTS voice_note_url TEXT;
ALTER TABLE public.entries ADD COLUMN IF NOT EXISTS business_id UUID;

-- Create entry_history table for edit tracking
CREATE TABLE IF NOT EXISTS public.entry_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  entry_id UUID NOT NULL REFERENCES public.entries(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  field_name TEXT NOT NULL,
  old_value TEXT,
  new_value TEXT,
  changed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on entry_history
ALTER TABLE public.entry_history ENABLE ROW LEVEL SECURITY;

-- Create policies for entry_history
CREATE POLICY "Users can view their own entry history" 
ON public.entry_history 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create entry history" 
ON public.entry_history 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Add business_id to books table if not exists
ALTER TABLE public.books ADD COLUMN IF NOT EXISTS business_id UUID;

-- Create businesses table for multiple business support
CREATE TABLE IF NOT EXISTS public.businesses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on businesses
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;

-- Create policies for businesses
CREATE POLICY "Users can view their own businesses" 
ON public.businesses 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own businesses" 
ON public.businesses 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own businesses" 
ON public.businesses 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own businesses" 
ON public.businesses 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create book_shares table for sharing functionality
CREATE TABLE IF NOT EXISTS public.book_shares (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  book_id UUID NOT NULL REFERENCES public.books(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL,
  shared_with_email TEXT NOT NULL,
  permission TEXT NOT NULL DEFAULT 'view', -- 'view' or 'edit'
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on book_shares
ALTER TABLE public.book_shares ENABLE ROW LEVEL SECURITY;

-- Create policies for book_shares
CREATE POLICY "Users can view shares for their books" 
ON public.book_shares 
FOR SELECT 
USING (auth.uid() = owner_id);

CREATE POLICY "Users can create shares for their books" 
ON public.book_shares 
FOR INSERT 
WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can delete shares for their books" 
ON public.book_shares 
FOR DELETE 
USING (auth.uid() = owner_id);

-- Create trigger for entry history tracking
CREATE OR REPLACE FUNCTION public.track_entry_changes()
RETURNS TRIGGER AS $$
BEGIN
  -- Track changes for important fields
  IF OLD.amount IS DISTINCT FROM NEW.amount THEN
    INSERT INTO public.entry_history (entry_id, user_id, field_name, old_value, new_value)
    VALUES (NEW.id, NEW.user_id, 'amount', OLD.amount::text, NEW.amount::text);
  END IF;
  
  IF OLD.description IS DISTINCT FROM NEW.description THEN
    INSERT INTO public.entry_history (entry_id, user_id, field_name, old_value, new_value)
    VALUES (NEW.id, NEW.user_id, 'description', OLD.description, NEW.description);
  END IF;
  
  IF OLD.category IS DISTINCT FROM NEW.category THEN
    INSERT INTO public.entry_history (entry_id, user_id, field_name, old_value, new_value)
    VALUES (NEW.id, NEW.user_id, 'category', OLD.category, NEW.category);
  END IF;
  
  IF OLD.date IS DISTINCT FROM NEW.date THEN
    INSERT INTO public.entry_history (entry_id, user_id, field_name, old_value, new_value)
    VALUES (NEW.id, NEW.user_id, 'date', OLD.date::text, NEW.date::text);
  END IF;
  
  IF OLD.time IS DISTINCT FROM NEW.time THEN
    INSERT INTO public.entry_history (entry_id, user_id, field_name, old_value, new_value)
    VALUES (NEW.id, NEW.user_id, 'time', OLD.time::text, NEW.time::text);
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for entry updates
DROP TRIGGER IF EXISTS track_entry_changes_trigger ON public.entries;
CREATE TRIGGER track_entry_changes_trigger
  AFTER UPDATE ON public.entries
  FOR EACH ROW
  EXECUTE FUNCTION public.track_entry_changes();

-- Update books timestamp trigger
CREATE OR REPLACE FUNCTION public.update_book_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.books 
  SET updated_at = now() 
  WHERE id = COALESCE(NEW.book_id, OLD.book_id);
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for books timestamp updates
DROP TRIGGER IF EXISTS update_book_timestamp_trigger ON public.entries;
CREATE TRIGGER update_book_timestamp_trigger
  AFTER INSERT OR UPDATE OR DELETE ON public.entries
  FOR EACH ROW
  EXECUTE FUNCTION public.update_book_timestamp();