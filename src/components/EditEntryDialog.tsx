import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBookEntries, useEntryHistory, Entry } from '@/hooks/useBooks';
import { Camera, Mic, History } from 'lucide-react';

interface EditEntryDialogProps {
  bookId: string;
  entry: Entry;
  open: boolean;
  onClose: () => void;
}

export const EditEntryDialog: React.FC<EditEntryDialogProps> = ({
  bookId,
  entry,
  open,
  onClose
}) => {
  const [formData, setFormData] = useState({
    amount: entry.amount.toString(),
    description: entry.description || '',
    category: entry.category || '',
    date: entry.date,
    time: entry.time || '',
  });
  const [updating, setUpdating] = useState(false);
  
  const { updateEntry, deleteEntry, copyEntry } = useBookEntries(bookId);
  const { history } = useEntryHistory(entry.id);

  const categories = entry.type === 'cash_in' 
    ? ['Sales', 'Service', 'Investment', 'Loan', 'Other']
    : ['Supplies', 'Rent', 'Utilities', 'Marketing', 'Salary', 'Other'];

  useEffect(() => {
    setFormData({
      amount: entry.amount.toString(),
      description: entry.description || '',
      category: entry.category || '',
      date: entry.date,
      time: entry.time || '',
    });
  }, [entry]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || parseFloat(formData.amount) <= 0) return;
    
    setUpdating(true);
    try {
      await updateEntry(entry.id, {
        amount: parseFloat(formData.amount),
        description: formData.description || undefined,
        category: formData.category || undefined,
        date: formData.date,
        time: formData.time || undefined,
      });
      onClose();
    } catch (error) {
      // Error handled in hook
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this entry?')) {
      try {
        await deleteEntry(entry.id);
        onClose();
      } catch (error) {
        // Error handled in hook
      }
    }
  };

  const handleCopy = async () => {
    try {
      await copyEntry(entry.id);
      onClose();
    } catch (error) {
      // Error handled in hook
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Edit {entry.type === 'cash_in' ? 'Cash In' : 'Cash Out'} Entry
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="edit" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="edit">Edit Entry</TabsTrigger>
            <TabsTrigger value="history">
              <History className="w-4 h-4 mr-2" />
              History ({history.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="edit" className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="amount">Amount *</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                    className="mt-1"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="mt-1"
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className="mt-1"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Media attachments display */}
              {(entry.image_url || entry.voice_note_url) && (
                <div className="border rounded-lg p-4">
                  <Label>Attachments</Label>
                  <div className="flex gap-2 mt-2">
                    {entry.image_url && (
                      <div className="flex items-center gap-2 text-sm">
                        <Camera className="w-4 h-4" />
                        <span>Image attached</span>
                      </div>
                    )}
                    {entry.voice_note_url && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mic className="w-4 h-4" />
                        <span>Voice note attached</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              <div className="flex gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={updating}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCopy}
                  disabled={updating}
                >
                  Copy Entry
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={updating}
                >
                  Delete
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={!formData.amount || parseFloat(formData.amount) <= 0 || updating}
                >
                  {updating ? 'Updating...' : 'Update Entry'}
                </Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <div className="max-h-96 overflow-y-auto">
              {history.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No edit history available
                </p>
              ) : (
                <div className="space-y-3">
                  {history.map((change) => (
                    <div key={change.id} className="border rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium capitalize">
                          {change.field_name.replace('_', ' ')}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {new Date(change.changed_at).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-sm">
                        <div className="text-red-600">
                          <span className="font-medium">Old:</span> {change.old_value || 'Empty'}
                        </div>
                        <div className="text-green-600">
                          <span className="font-medium">New:</span> {change.new_value || 'Empty'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};