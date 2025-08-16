import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Check } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  duration: string;
  businesses: string;
  members: string;
  features: string[];
  recommended?: boolean;
}

interface SubscriptionScreenProps {
  onBack: () => void;
  variant?: 'full' | 'recommended';
}

export const SubscriptionScreen: React.FC<SubscriptionScreenProps> = ({ 
  onBack,
  variant = 'full'
}) => {
  const [selectedPlan, setSelectedPlan] = useState<string>('professional');

  const fullPlans: Plan[] = [
    {
      id: 'professional',
      name: 'Professional',
      price: 'Rs 1,950.00',
      originalPrice: 'Rs 1,950.00',
      duration: '/month',
      businesses: 'Manage 3 Businesses',
      members: 'Up to 8 members in each business',
      features: ['Free FOR 2 WEEKS', 'Rs 1,950.00 /MONTH AFTERWARDS'],
    },
    {
      id: 'business',
      name: 'Business',
      price: 'Rs 4,950.00',
      originalPrice: 'Rs 4,950.00',
      duration: '/month',
      businesses: 'Manage 10 Businesses',
      members: 'Up to 15 members in each business',
      features: ['Free FOR 2 WEEKS', 'Rs 4,950.00 /MONTH AFTERWARDS'],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Rs 16,500.00',
      originalPrice: 'Rs 16,500.00',
      duration: '/month',
      businesses: 'Unlimited Business',
      members: 'Unlimited members in each business',
      features: ['Free FOR 2 WEEKS', 'Rs 16,500.00 /MONTH AFTERWARDS'],
    },
  ];

  const recommendedPlans: Plan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: 'Rs 650.00',
      originalPrice: 'Rs 650.00',
      duration: '/month',
      businesses: 'Manage 1 Business',
      members: 'Up to 2 members in each business',
      features: ['Free FOR 2 WEEKS', 'Rs 650.00 /MONTH AFTERWARDS'],
      recommended: true,
    },
    {
      id: 'essentials',
      name: 'Essentials',
      price: 'Rs 1,300.00',
      originalPrice: 'Rs 1,300.00',
      duration: '/month',
      businesses: 'Manage 2 Businesses',
      members: 'Up to 4 members in each business',
      features: ['Free FOR 2 WEEKS', 'Rs 1,300.00 /MONTH AFTERWARDS'],
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 'Rs 1,950.00',
      originalPrice: 'Rs 1,950.00',
      duration: '/month',
      businesses: 'Manage 3 Businesses',
      members: 'Up to 8 members in each business',
      features: ['Free FOR 2 WEEKS', 'Rs 1,950.00 /MONTH AFTERWARDS'],
    },
  ];

  const plans = variant === 'recommended' ? recommendedPlans : fullPlans;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-lg font-semibold text-gray-900 ml-4">Choose Subscription</h1>
        </div>
      </div>

      <div className="px-6 py-6">
        {variant === 'recommended' && (
          <div className="mb-6">
            <p className="text-gray-800 mb-2">Please subscribe to continue using CashBook.</p>
            <p className="text-gray-800 font-semibold mb-4">Best suited for you:</p>
          </div>
        )}

        {variant === 'recommended' && (
          <div className="mb-6">
            <p className="text-gray-800 font-semibold mb-4">Choose another plan</p>
          </div>
        )}

        {/* Plans */}
        <div className="space-y-6">
          {plans.map((plan, index) => (
            <Card 
              key={plan.id} 
              className={`p-4 relative ${
                plan.recommended ? 'border-2 border-primary bg-primary/5' : ''
              } ${selectedPlan === plan.id ? 'border-primary' : ''}`}
            >
              {/* Free Trial Badge */}
              <div className="absolute -top-3 right-4">
                <Badge className="bg-green-500 text-white px-3 py-1 rounded-full">
                  2 WEEKS FREE TRIAL
                </Badge>
              </div>

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div 
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      (plan.recommended && index === 0) || selectedPlan === plan.id
                        ? 'border-primary bg-primary' 
                        : 'border-gray-300'
                    }`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    {((plan.recommended && index === 0) || selectedPlan === plan.id) && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-gray-900">
                    {plan.price} <span className="text-base font-normal text-gray-500">{plan.duration}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <span className="font-medium">Free FOR 2 WEEKS</span>
                  <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                </div>
                <div className="text-sm text-gray-600">
                  {plan.originalPrice} <span className="text-gray-500">/MONTH AFTERWARDS</span>
                </div>
              </div>

              <div className="space-y-2 text-gray-700">
                <p>{plan.businesses}</p>
                <p>{plan.members}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Common Features */}
        <div className="mt-8">
          <h3 className="text-gray-800 font-semibold mb-4">Common features & permissions</h3>
          <div className="space-y-2 text-gray-700">
            <p>You can add unlimited books in all the plans.</p>
            <p>Download reports.</p>
          </div>
        </div>

        {/* Subscribe Button */}
        <div className="mt-8">
          <Button className="w-full h-14 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg">
            SUBSCRIBE
          </Button>
        </div>
      </div>
    </div>
  );
};