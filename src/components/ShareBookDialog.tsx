import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

interface ShareBookDialogProps {
  bookId: string;
  open: boolean;
  onClose: () => void;
}

export const ShareBookDialog: React.FC<ShareBookDialogProps> = ({
  bookId,
  open,
  onClose
}) => {
  const [email, setEmail] = useState('');
  const [permission, setPermission] = useState<'view' | 'edit'>('view');
  const [sharing, setSharing] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !user) return;
    
    setSharing(true);
    try {
      const { error } = await supabase
        .from('book_shares')
        .insert({
          book_id: bookId,
          owner_id: user.id,
          shared_with_email: email.trim(),
          permission,
        });

      if (error) throw error;

      toast.success(`Book shared with ${email} successfully!`);
      handleClose();
    } catch (error: any) {
      console.error('Error sharing book:', error);
      toast.error('Failed to share book');
    } finally {
      setSharing(false);
    }
  };

  const handleClose = () => {
    setEmail('');
    setPermission('view');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Cashbook</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email to share with"
              className="mt-1"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="permission">Permission Level</Label>
            <Select value={permission} onValueChange={(value: 'view' | 'edit') => setPermission(value)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="view">View Only</SelectItem>
                <SelectItem value="edit">Can Edit</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              disabled={sharing}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={!email.trim() || sharing}
            >
              {sharing ? 'Sharing...' : 'Share Book'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};