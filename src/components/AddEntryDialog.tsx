import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useBookEntries, useBusinesses } from '@/hooks/useBooks';
import { Camera, Mic, MicOff } from 'lucide-react';

interface AddEntryDialogProps {
  bookId: string;
  type: 'cash_in' | 'cash_out';
  open: boolean;
  onClose: () => void;
}

export const AddEntryDialog: React.FC<AddEntryDialogProps> = ({
  bookId,
  type,
  open,
  onClose
}) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(new Date().toTimeString().split(' ')[0].slice(0, 5));
  const [businessId, setBusinessId] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceBlob, setVoiceBlob] = useState<Blob | null>(null);
  const [adding, setAdding] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  
  const { addEntry } = useBookEntries(bookId);
  const { businesses } = useBusinesses();

  const categories = type === 'cash_in' 
    ? ['Sales', 'Service', 'Investment', 'Loan', 'Other']
    : ['Supplies', 'Rent', 'Utilities', 'Marketing', 'Salary', 'Other'];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setVoiceBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    
    setAdding(true);
    try {
      // For now, just pass the file references - in a real app you'd upload to storage first
      await addEntry(
        type, 
        parseFloat(amount), 
        description || undefined, 
        category || undefined, 
        date,
        time,
        imageFile ? 'image-placeholder' : undefined,
        voiceBlob ? 'voice-placeholder' : undefined,
        businessId || undefined
      );
      handleClose();
    } catch (error) {
      // Error handled in hook
    } finally {
      setAdding(false);
    }
  };

  const handleClose = () => {
    setAmount('');
    setDescription('');
    setCategory('');
    setBusinessId('');
    setDate(new Date().toISOString().split('T')[0]);
    setTime(new Date().toTimeString().split(' ')[0].slice(0, 5));
    setImageFile(null);
    setVoiceBlob(null);
    if (isRecording) stopRecording();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {type === 'cash_in' ? 'Add Cash In' : 'Add Cash Out'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="amount">Amount *</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="mt-1"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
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
          
          {businesses.length > 0 && (
            <div>
              <Label htmlFor="business">Business</Label>
              <Select value={businessId} onValueChange={setBusinessId}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select business (optional)" />
                </SelectTrigger>
                <SelectContent>
                  {businesses.map((business) => (
                    <SelectItem key={business.id} value={business.id}>
                      {business.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description"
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
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1"
                required
              />
            </div>
          </div>

          {/* Media attachments */}
          <div className="space-y-3">
            <Label>Attachments</Label>
            
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2"
              >
                <Camera className="w-4 h-4" />
                {imageFile ? 'Image Selected' : 'Add Image'}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={isRecording ? stopRecording : startRecording}
                className={`flex items-center gap-2 ${isRecording ? 'text-red-600' : ''}`}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {isRecording ? 'Stop Recording' : voiceBlob ? 'Voice Recorded' : 'Add Voice Note'}
              </Button>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
            
            {(imageFile || voiceBlob) && (
              <div className="text-sm text-muted-foreground">
                {imageFile && <div>• Image: {imageFile.name}</div>}
                {voiceBlob && <div>• Voice note recorded</div>}
              </div>
            )}
          </div>
          
          <div className="flex space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              disabled={adding}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className={`flex-1 ${
                type === 'cash_in' 
                  ? 'bg-green-500 hover:bg-green-600' 
                  : 'bg-red-500 hover:bg-red-600'
              }`}
              disabled={!amount || parseFloat(amount) <= 0 || adding}
            >
              {adding ? 'Adding...' : `Add ${type === 'cash_in' ? 'Income' : 'Expense'}`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};