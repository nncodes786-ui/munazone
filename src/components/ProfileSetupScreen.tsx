
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ProfileSetupScreenProps {
  onNext: () => void;
}

export const ProfileSetupScreen: React.FC<ProfileSetupScreenProps> = ({ onNext }) => {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [noBusinessOwned, setNoBusinessOwned] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user, profile, refetchProfile } = useAuth();

  // Pre-populate form if profile exists
  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setBusinessName(profile.business_name || '');
      setNoBusinessOwned(!profile.business_name);
    }
  }, [profile]);

  const handleSaveProfile = async () => {
    if (!user) {
      toast.error('User not authenticated');
      return;
    }
    
    if (!fullName.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    
    setLoading(true);
    try {
      const profileData = {
        user_id: user.id,
        full_name: fullName.trim(),
        business_name: noBusinessOwned ? null : (businessName.trim() || null)
      };

      // Use upsert to handle both insert and update cases
      const { error } = await supabase
        .from('profiles')
        .upsert(profileData, {
          onConflict: 'user_id'
        });

      if (error) {
        console.error('Error saving profile:', error);
        throw error;
      }

      // Refetch profile to update the auth context
      await refetchProfile();
      
      toast.success('Profile saved successfully!');
      onNext();
    } catch (error: any) {
      console.error('Error saving profile:', error);
      toast.error(error.message || 'Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // If profile already exists and has required data, skip to next step
  useEffect(() => {
    if (profile && profile.full_name) {
      // User already has a profile, skip this step
      onNext();
    }
  }, [profile, onNext]);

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
              placeholder="Enter your full name"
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
              onCheckedChange={(checked) => {
                setNoBusinessOwned(checked as boolean);
                if (checked) {
                  setBusinessName('');
                }
              }}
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
          onClick={handleSaveProfile}
          className="w-full mt-12 h-12 text-white font-medium gradient-primary rounded-lg"
          disabled={!fullName.trim() || loading}
        >
          {loading ? 'Saving...' : 'GET STARTED'}
        </Button>
      </div>
    </div>
  );
};
