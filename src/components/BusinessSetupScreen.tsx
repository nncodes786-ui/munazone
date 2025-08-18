
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronLeft, Users, Truck, Factory, Briefcase, TrendingUp, Grid3X3 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface BusinessSetupScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const BusinessSetupScreen: React.FC<BusinessSetupScreenProps> = ({ onNext, onBack }) => {
  const [businessName, setBusinessName] = useState('');
  const [businessCategory, setBusinessCategory] = useState('');
  const [businessType, setBusinessType] = useState('retailer');
  const [loading, setLoading] = useState(false);
  const { user, profile, refetchProfile } = useAuth();

  // Pre-populate business name from profile
  useEffect(() => {
    if (profile?.business_name) {
      setBusinessName(profile.business_name);
    }
  }, [profile]);

  // If user has no business (selected "I don't own a business"), skip this step
  useEffect(() => {
    if (profile && profile.business_name === null) {
      // User indicated they don't own a business, skip to dashboard
      onNext();
    }
  }, [profile, onNext]);

  const handleCreateBusiness = async () => {
    if (!user) {
      toast.error('User not authenticated');
      return;
    }
    
    if (!businessName.trim()) {
      toast.error('Please enter a business name');
      return;
    }
    
    setLoading(true);
    try {
      // Update profile with business details
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          business_name: businessName.trim(),
        })
        .eq('user_id', user.id);

      if (profileError) {
        console.error('Profile update error:', profileError);
        throw profileError;
      }

      // Create default business book
      const { error: bookError } = await supabase
        .from('books')
        .insert({
          user_id: user.id,
          name: businessName.trim(),
          description: `${businessType} business book`,
          currency: 'PKR'
        });

      if (bookError) {
        console.error('Book creation error:', bookError);
        throw bookError;
      }

      // Refetch profile to update the auth context
      await refetchProfile();

      toast.success('Business setup completed!');
      onNext();
    } catch (error: any) {
      console.error('Error creating business:', error);
      toast.error(error.message || 'Failed to setup business. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const businessTypes = [
    { id: 'retailer', label: 'Retailer', icon: Users, selected: true },
    { id: 'distributor', label: 'Distributor', icon: Truck },
    { id: 'manufacturer', label: 'Manufacturer', icon: Factory },
    { id: 'service-provider', label: 'Service Provider', icon: Briefcase },
    { id: 'trader', label: 'Trader', icon: TrendingUp },
    { id: 'other', label: 'Other', icon: Grid3X3 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-4 py-4">
        <div className="flex items-center">
          <button onClick={onBack} className="mr-4">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold">Setup Your Business</h1>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto">
        {/* Business Name */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
          <Input
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Enter your business name"
            className="h-12 border-2 border-primary/30 focus:border-primary"
          />
        </div>

        {/* Business Category */}
        <div className="mb-6">
          <Select value={businessCategory} onValueChange={setBusinessCategory}>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Select Business Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="automotive">Automotive</SelectItem>
              <SelectItem value="retail">Retail</SelectItem>
              <SelectItem value="food">Food & Beverage</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="healthcare">Healthcare</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Business Type */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-4">Select Business Type</label>
          <div className="grid grid-cols-2 gap-3">
            {businessTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = businessType === type.id;
              
              return (
                <button
                  key={type.id}
                  onClick={() => setBusinessType(type.id)}
                  className={`p-4 rounded-lg border-2 flex flex-col items-center space-y-2 transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isSelected ? 'text-primary' : 'text-gray-600'}`} />
                  <span className={`text-sm font-medium ${isSelected ? 'text-primary' : 'text-gray-700'}`}>
                    {type.label}
                  </span>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Create Business Button */}
        <Button
          onClick={handleCreateBusiness}
          className="w-full h-12 gradient-primary text-white font-medium rounded-lg"
          disabled={!businessName.trim() || loading}
        >
          {loading ? 'Creating...' : 'Create Business'}
        </Button>
      </div>
    </div>
  );
};
