import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

export interface Book {
  id: string;
  name: string;
  description?: string;
  currency: string;
  business_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Business {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Entry {
  id: string;
  book_id: string;
  business_id?: string;
  type: 'cash_in' | 'cash_out';
  amount: number;
  description?: string;
  category?: string;
  date: string;
  time?: string;
  image_url?: string;
  voice_note_url?: string;
  created_at: string;
  updated_at: string;
}

export interface EntryHistory {
  id: string;
  entry_id: string;
  field_name: string;
  old_value?: string;
  new_value?: string;
  changed_at: string;
}

export interface BookSummary {
  total_in: number;
  total_out: number;
  net_balance: number;
}

// Business management hook
export const useBusinesses = () => {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchBusinesses = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBusinesses(data || []);
    } catch (error: any) {
      console.error('Error fetching businesses:', error);
      toast.error('Failed to load businesses');
    } finally {
      setLoading(false);
    }
  };

  const createBusiness = async (name: string, description?: string) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('businesses')
        .insert({
          user_id: user.id,
          name,
          description,
        })
        .select()
        .single();

      if (error) throw error;

      setBusinesses(prev => [data, ...prev]);
      toast.success('Business created successfully!');
      return data;
    } catch (error: any) {
      console.error('Error creating business:', error);
      toast.error('Failed to create business');
      throw error;
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, [user]);

  return {
    businesses,
    loading,
    createBusiness,
    refetch: fetchBusinesses,
  };
};

export const useBooks = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchBooks = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setBooks(data || []);
    } catch (error: any) {
      console.error('Error fetching books:', error);
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const createBook = async (name: string, description?: string, businessId?: string) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('books')
        .insert({
          user_id: user.id,
          name,
          description,
          business_id: businessId,
        })
        .select()
        .single();

      if (error) throw error;

      setBooks(prev => [data, ...prev]);
      toast.success('Book created successfully!');
      return data;
    } catch (error: any) {
      console.error('Error creating book:', error);
      toast.error('Failed to create book');
      throw error;
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [user]);

  return {
    books,
    loading,
    createBook,
    refetch: fetchBooks,
  };
};

export const useBookEntries = (bookId: string) => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [summary, setSummary] = useState<BookSummary>({
    total_in: 0,
    total_out: 0,
    net_balance: 0,
  });
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchEntries = async () => {
    if (!user || !bookId) return;

    try {
      const { data, error } = await supabase
        .from('entries')
        .select('*')
        .eq('book_id', bookId)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setEntries((data || []) as Entry[]);

      // Calculate summary
      const total_in = (data || [])
        .filter(entry => entry.type === 'cash_in')
        .reduce((sum, entry) => sum + parseFloat(entry.amount.toString()), 0);

      const total_out = (data || [])
        .filter(entry => entry.type === 'cash_out')
        .reduce((sum, entry) => sum + parseFloat(entry.amount.toString()), 0);

      setSummary({
        total_in,
        total_out,
        net_balance: total_in - total_out,
      });
    } catch (error: any) {
      console.error('Error fetching entries:', error);
      toast.error('Failed to load entries');
    } finally {
      setLoading(false);
    }
  };

  const addEntry = async (
    type: 'cash_in' | 'cash_out',
    amount: number,
    description?: string,
    category?: string,
    date?: string,
    time?: string,
    imageUrl?: string,
    voiceNoteUrl?: string,
    businessId?: string
  ) => {
    if (!user || !bookId) return;

    try {
      const { data, error } = await supabase
        .from('entries')
        .insert({
          book_id: bookId,
          user_id: user.id,
          business_id: businessId,
          type,
          amount,
          description,
          category,
          date: date || new Date().toISOString().split('T')[0],
          time: time || new Date().toTimeString().split(' ')[0],
          image_url: imageUrl,
          voice_note_url: voiceNoteUrl,
        })
        .select()
        .single();

      if (error) throw error;

      await fetchEntries(); // Auto-refresh entries
      toast.success(`${type === 'cash_in' ? 'Cash In' : 'Cash Out'} entry added!`);
      return data;
    } catch (error: any) {
      console.error('Error adding entry:', error);
      toast.error('Failed to add entry');
      throw error;
    }
  };

  const updateEntry = async (
    entryId: string,
    updates: Partial<Entry>
  ) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('entries')
        .update(updates)
        .eq('id', entryId)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;

      await fetchEntries(); // Auto-refresh entries
      toast.success('Entry updated successfully!');
      return data;
    } catch (error: any) {
      console.error('Error updating entry:', error);
      toast.error('Failed to update entry');
      throw error;
    }
  };

  const deleteEntry = async (entryId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('entries')
        .delete()
        .eq('id', entryId)
        .eq('user_id', user.id);

      if (error) throw error;

      await fetchEntries(); // Auto-refresh entries
      toast.success('Entry deleted successfully!');
    } catch (error: any) {
      console.error('Error deleting entry:', error);
      toast.error('Failed to delete entry');
      throw error;
    }
  };

  const copyEntry = async (entryId: string) => {
    if (!user) return;

    try {
      const entry = entries.find(e => e.id === entryId);
      if (!entry) throw new Error('Entry not found');

      const { data, error } = await supabase
        .from('entries')
        .insert({
          book_id: entry.book_id,
          user_id: user.id,
          business_id: entry.business_id,
          type: entry.type,
          amount: entry.amount,
          description: `Copy of ${entry.description}`,
          category: entry.category,
          date: new Date().toISOString().split('T')[0],
          time: new Date().toTimeString().split(' ')[0],
        })
        .select()
        .single();

      if (error) throw error;

      await fetchEntries(); // Auto-refresh entries
      toast.success('Entry copied successfully!');
      return data;
    } catch (error: any) {
      console.error('Error copying entry:', error);
      toast.error('Failed to copy entry');
      throw error;
    }
  };

  useEffect(() => {
    fetchEntries();
  }, [bookId, user]);

  return {
    entries,
    summary,
    loading,
    addEntry,
    updateEntry,
    deleteEntry,
    copyEntry,
    refetch: fetchEntries,
  };
};

// Hook for entry history
export const useEntryHistory = (entryId: string) => {
  const [history, setHistory] = useState<EntryHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchHistory = async () => {
    if (!user || !entryId) return;

    try {
      const { data, error } = await supabase
        .from('entry_history')
        .select('*')
        .eq('entry_id', entryId)
        .eq('user_id', user.id)
        .order('changed_at', { ascending: false });

      if (error) throw error;
      setHistory(data || []);
    } catch (error: any) {
      console.error('Error fetching entry history:', error);
      toast.error('Failed to load entry history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [entryId, user]);

  return {
    history,
    loading,
    refetch: fetchHistory,
  };
};