import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronLeft, Users, Truck, Factory, Briefcase, TrendingUp, Grid3X3 } from 'lucide-react';

interface BusinessSetupScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const BusinessSetupScreen: React.FC<BusinessSetupScreenProps> = ({ onNext, onBack }) => {
  const [businessName, setBusinessName] = useState('');
  const [businessCategory, setBusinessCategory] = useState('');
  const [businessType, setBusinessType] = useState('retailer');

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
            placeholder="Ramplal Motors"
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
                      ? 'border-primary bg-primary-light'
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
          onClick={onNext}
          className="w-full h-12 gradient-primary text-white font-medium rounded-lg"
          disabled={!businessName}
        >
          Create Business
        </Button>
      </div>
    </div>
  );
};