import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { User } from 'lucide-react';

interface ProfileSetupScreenProps {
  onNext: () => void;
}

export const ProfileSetupScreen: React.FC<ProfileSetupScreenProps> = ({ onNext }) => {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [noBusinessOwned, setNoBusinessOwned] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="max-w-md mx-auto">
        {/* Success Badge */}
        <div className="bg-success text-success-foreground px-4 py-2 rounded-full text-center mb-8">
          <span className="text-sm font-medium">Verification Successful!</span>
        </div>

        {/* Avatar */}
        <div className="flex justify-center mb-8">
          <div className="bg-primary rounded-full p-6">
            <User className="w-16 h-16 text-primary-foreground" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Add Your Details</h1>
          <p className="text-gray-500">Setting up your profile</p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Your Full Name</label>
            <Input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Farwad"
              className="h-12 border-2 border-primary/20 focus:border-primary"
            />
          </div>

          <div>
            <Input
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Business Name"
              className="h-12 border-gray-300 focus:border-primary"
              disabled={noBusinessOwned}
            />
            <p className="text-xs text-gray-500 mt-1">Business/Organisation name</p>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="no-business"
              checked={noBusinessOwned}
              onCheckedChange={(checked) => setNoBusinessOwned(checked as boolean)}
            />
            <label
              htmlFor="no-business"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              I don't own a business
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <Button 
          onClick={onNext}
          className="w-full mt-12 h-12 text-white font-medium gradient-primary rounded-lg"
          disabled={!fullName}
        >
          GET STARTED
        </Button>
      </div>
    </div>
  );
};