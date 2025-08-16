import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Search, Play, ChevronRight, MessageCircle } from 'lucide-react';

export const HelpSupportScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All (51)', count: 51 },
    { id: 'basics', label: 'Basics (11)', count: 11 },
    { id: 'business-profile', label: 'Business Profile (5)', count: 5 },
    { id: 'business', label: 'Business', count: 0 },
  ];

  const faqs = [
    'How to use CashBook App?',
    'How to do backdated entries?',
    'How to view daily or monthly data in a book?',
    'How to Change Mobile Number?',
    'How to setup App Lock with Fingerprint/Pin/Password?',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-6 border-b">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Help & Support</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search.."
            className="pl-10 h-12 bg-gray-100 border-0"
          />
        </div>
      </div>

      <div className="px-6 py-6">
        {/* FAQ Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Frequently asked questions</h2>
          
          {/* Video Cards */}
          <div className="grid grid-cols-1 gap-4 mb-6">
            <Card className="relative overflow-hidden">
              <div className="aspect-video bg-gray-800 flex items-center justify-center">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">C</span>
                  </div>
                  <div className="text-white">
                    <h4 className="font-medium">FAQ- English-V-3.0.0-How t</h4>
                    <p className="text-sm opacity-90">CashBook - UPI Wallets for Employees</p>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-red-600 rounded-xl flex items-center justify-center">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-medium text-gray-900">How to use CashBook App?</h4>
              </div>
            </Card>

            <Card className="relative overflow-hidden">
              <div className="aspect-video bg-primary flex items-center justify-center">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">C</span>
                  </div>
                  <div className="text-white">
                    <h4 className="font-medium">FAQ</h4>
                    <p className="text-sm opacity-90">Ca</p>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-red-600 rounded-xl flex items-center justify-center">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-medium text-gray-900">What is Business</h4>
              </div>
            </Card>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={`whitespace-nowrap rounded-full px-4 ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-700 border-gray-300'
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">{faq}</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-24 right-6">
        <Button size="icon" className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg">
          <MessageCircle className="w-6 h-6 text-white" />
        </Button>
      </div>

      {/* Floating Email Button */}
      <div className="fixed bottom-40 right-6">
        <Button size="icon" className="w-12 h-12 bg-gray-800 hover:bg-gray-900 rounded-full shadow-lg">
          <span className="text-white text-lg">✉</span>
        </Button>
      </div>
    </div>
  );
};