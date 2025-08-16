import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, X, Building, Users, Search, MoreVertical, Menu } from 'lucide-react';

interface DashboardScreenProps {
  businessName: string;
  onOpenBook?: () => void;
  onSubscribe?: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ 
  businessName,
  onOpenBook,
  onSubscribe 
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6 text-gray-600" />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">{businessName || "Farwa's Business"}</h1>
              <p className="text-sm text-gray-500">Tap to switch business</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="icon" className="rounded-full">
              <Users className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Premium Banner */}
      <div className="px-6 py-4">
        <Card className="gradient-primary text-white p-4 relative overflow-hidden">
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
      </div>

      {/* Your Books Section */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Your Books</h2>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Search className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Business Book Card */}
        <Card className="p-4 mb-6 cursor-pointer hover:bg-gray-50" onClick={onOpenBook}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Business Book</h3>
                <p className="text-sm text-gray-500">Created just now</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-success">0</span>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Add New Book Button */}
      <div className="px-6 mb-20">
        <Button className="w-full h-14 gradient-primary text-white font-medium rounded-full flex items-center justify-center space-x-2">
          <Plus className="w-6 h-6" />
          <span>ADD NEW BOOK</span>
        </Button>
      </div>
    </div>
  );
};