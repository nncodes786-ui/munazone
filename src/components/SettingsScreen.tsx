import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Users, 
  CheckCircle, 
  Building, 
  Smartphone, 
  User, 
  Info,
  ChevronRight,
  MessageCircle,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface SettingsScreenProps {
  onAddTeamMember?: () => void;
  onProfile?: () => void;
  onBusinessSettings?: () => void;
  onAppSettings?: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ 
  onAddTeamMember,
  onProfile,
  onBusinessSettings,
  onAppSettings 
}) => {
  const { signOut } = useAuth();
  const settingsItems = [
    {
      id: 'business-team',
      icon: Users,
      title: 'Business Team',
      description: 'Add, remove or change role',
      category: 'business'
    },
    {
      id: 'requests',
      icon: CheckCircle,
      title: 'Requests',
      description: 'Approve or deny requests',
      category: 'business'
    },
    {
      id: 'business-settings',
      icon: Building,
      title: 'Business Settings',
      description: 'Settings specific to this business',
      category: 'business'
    },
    {
      id: 'app-settings',
      icon: Smartphone,
      title: 'App Settings',
      description: 'Language, Theme, Security, Backup',
      category: 'general'
    },
    {
      id: 'profile',
      icon: User,
      title: 'Your Profile',
      description: 'Name, Mobile Number, Email',
      category: 'general'
    },
    {
      id: 'about',
      icon: Info,
      title: 'About CashBook',
      description: 'Privacy policy, T&C, About us',
      category: 'general'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-6 border-b">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      </div>

      <div className="px-6 py-6">
        {/* Add Missing Details Banner */}
        <Card className="mb-8 gradient-primary text-white p-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold">ADD MISSING DETAILS</span>
            <ChevronRight className="w-6 h-6" />
          </div>
        </Card>

        {/* Business Settings */}
        <div className="space-y-4 mb-8">
          {settingsItems.filter(item => item.category === 'business').map((item) => {
            const Icon = item.icon;
            return (
              <Card 
                key={item.id} 
                className="p-4 cursor-pointer hover:bg-gray-50" 
                onClick={() => {
                  if (item.id === 'business-team') onAddTeamMember?.();
                  else if (item.id === 'business-settings') onBusinessSettings?.();
                }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* General Settings */}
        <div className="mb-4">
          <h3 className="text-gray-600 font-medium mb-4">General Settings</h3>
          <div className="space-y-4">
            {settingsItems.filter(item => item.category === 'general').map((item) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={item.id} 
                  className="p-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => {
                    if (item.id === 'profile') onProfile?.();
                    else if (item.id === 'app-settings') onAppSettings?.();
                    // Add handlers for other items as needed
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Logout Section */}
        <div className="mt-8">
          <Card 
            className="p-4 cursor-pointer hover:bg-gray-50"
            onClick={signOut}
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
                <LogOut className="w-6 h-6 text-destructive" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-destructive">Logout</h3>
                <p className="text-sm text-gray-500">Sign out of your account</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        </div>

        {/* Do More Section */}
        <div className="mt-8">
          <h3 className="text-gray-600 font-medium mb-4">Do more with CashBook</h3>
          <div className="flex space-x-4">
            <div className="flex-1 bg-gray-200 rounded-lg h-20"></div>
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};