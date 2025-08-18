import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Plus, Calendar, BookOpen, Building, Users, Search, MoreVertical, Menu, X } from 'lucide-react';
import { useBooks } from '@/hooks/useBooks';
import { useAuth } from '@/hooks/useAuth';
import { Skeleton } from '@/components/ui/skeleton';

interface DashboardScreenProps {
  businessName: string;
  onOpenBook: (bookId: string, bookName: string) => void;
  onSubscribe: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ 
  businessName, 
  onOpenBook, 
  onSubscribe 
}) => {
  const [showAddBook, setShowAddBook] = useState(false);
  const [newBookName, setNewBookName] = useState('');
  const [newBookDescription, setNewBookDescription] = useState('');
  const [addingBook, setAddingBook] = useState(false);
  const { books, loading, createBook } = useBooks();
  const { profile } = useAuth();

  const handleAddBook = async () => {
    if (!newBookName.trim()) return;
    
    setAddingBook(true);
    try {
      await createBook(newBookName, newBookDescription);
      setNewBookName('');
      setNewBookDescription('');
      setShowAddBook(false);
    } catch (error) {
      // Error is handled in the hook
    } finally {
      setAddingBook(false);
    }
  };

  const displayBusinessName = profile?.business_name || businessName || 'Your Business';
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="bg-primary rounded-full p-3">
            <User className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{displayBusinessName}</h1>
            <p className="text-sm text-gray-600">CashBook</p>
          </div>
        </div>
      </div>

      {/* Premium Banner */}
      <Card className="gradient-primary text-white p-4 mb-8 relative overflow-hidden">
        <button className="absolute top-4 right-4">
          <X className="w-6 h-6" />
        </button>
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">CashBook is Going Premium!</h3>
            <p className="text-sm text-white/90 mb-4">Please subscribe to continue using CashBook.</p>
            <Button
              variant="secondary"
              size="sm"
              className="bg-white text-primary hover:bg-white/90 font-medium"
              onClick={onSubscribe}
            >
              Subscribe
            </Button>
          </div>
          <div className="text-4xl">💳</div>
        </div>
      </Card>

      {/* Your Books Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Your Books</h2>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Search className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : books.length > 0 ? (
          <div className="space-y-4">
            {books.map((book) => (
              <Card 
                key={book.id}
                className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onOpenBook(book.id, book.name)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-primary rounded-lg p-3">
                      <BookOpen className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{book.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Created {new Date(book.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">0</div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No books yet. Create your first book to get started!</p>
          </Card>
        )}
      </div>

      {/* Add New Book Button */}
      <Dialog open={showAddBook} onOpenChange={setShowAddBook}>
        <DialogTrigger asChild>
          <Button 
            className="w-full h-12 gradient-primary text-white font-medium rounded-lg mb-6"
          >
            <Plus className="w-5 h-5 mr-2" />
            ADD NEW BOOK
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Book</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="book-name">Book Name</Label>
              <Input
                id="book-name"
                value={newBookName}
                onChange={(e) => setNewBookName(e.target.value)}
                placeholder="Enter book name"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="book-description">Description (Optional)</Label>
              <Input
                id="book-description"
                value={newBookDescription}
                onChange={(e) => setNewBookDescription(e.target.value)}
                placeholder="Enter book description"
                className="mt-1"
              />
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowAddBook(false)}
                disabled={addingBook}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                onClick={handleAddBook}
                disabled={!newBookName.trim() || addingBook}
              >
                {addingBook ? 'Creating...' : 'Create Book'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};