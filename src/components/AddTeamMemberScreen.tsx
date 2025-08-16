import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  ArrowLeft, 
  UserPlus, 
  Search, 
  Plus,
  AlertTriangle,
  X
} from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  phone: string;
  initial: string;
  color: string;
}

interface AddTeamMemberScreenProps {
  onBack: () => void;
}

export const AddTeamMemberScreen: React.FC<AddTeamMemberScreenProps> = ({ onBack }) => {
  const [showContacts, setShowContacts] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPermissionDenied, setShowPermissionDenied] = useState(false);

  const contacts: Contact[] = [
    { id: '1', name: 'Card Outlets', phone: '*000', initial: 'C', color: 'bg-purple-500' },
    { id: '2', name: 'Seema czn', phone: '+33366649994937', initial: 'S', color: 'bg-blue-500' },
    { id: '3', name: 'Seema Czn', phone: '+33669994937', initial: 'S', color: 'bg-green-500' },
    { id: '4', name: 'Kashaf Sakina', phone: '+923000700103', initial: 'K', color: 'bg-blue-600' },
    { id: '5', name: 'Laraib', phone: '+923022908900', initial: 'L', color: 'bg-green-600' },
    { id: '6', name: 'Wajiha Ishaq', phone: '+923079322836', initial: 'W', color: 'bg-purple-600' },
    { id: '7', name: 'Femt', phone: '+923091113368', initial: 'F', color: 'bg-blue-700' },
    { id: '8', name: 'Mustafa chachaa', phone: '+923102429517', initial: 'M', color: 'bg-purple-700' },
  ];

  const handleContactPermission = () => {
    // Simulate permission denied
    setShowPermissionDenied(true);
    setTimeout(() => setShowPermissionDenied(false), 3000);
  };

  if (showContacts) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" onClick={() => setShowContacts(false)}>
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-lg font-semibold text-gray-900 ml-4">Add Team Member</h1>
          </div>
        </div>

        {/* Search */}
        <div className="px-6 py-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Type to search and add"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Finding Users */}
        <div className="px-6 mb-4">
          <p className="text-gray-600">Finding CashBook Users.</p>
        </div>

        {/* Contacts */}
        <div className="px-6 mb-4">
          <p className="text-gray-600 mb-4">Choose From Contacts (198)</p>
          
          <div className="space-y-3">
            {contacts.map((contact) => (
              <Card key={contact.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${contact.color} rounded-full flex items-center justify-center`}>
                      <span className="text-white font-semibold">{contact.initial}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{contact.name}</h3>
                      <p className="text-sm text-gray-500">{contact.phone}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="text-primary border-primary">
                    INVITE
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Add Manually Button */}
        <div className="fixed bottom-6 right-6">
          <Button className="h-14 px-6 gradient-primary text-white rounded-full shadow-lg">
            <Plus className="w-6 h-6 mr-2" />
            ADD MANUALLY
          </Button>
        </div>

        {/* Permission Denied Toast */}
        {showPermissionDenied && (
          <div className="fixed bottom-4 left-4 right-4 bg-gray-800 text-white p-4 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-6 h-6 text-orange-500" />
              <span>Contact permission denied</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setShowPermissionDenied(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-lg font-semibold text-gray-900 ml-4">Add Team Member</h1>
        </div>
      </div>

      <div className="px-6 py-8">
        {/* Add Manually Option */}
        <Card className="p-4 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Add Manually</h3>
                <p className="text-sm text-gray-500">Enter name and add</p>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-6 h-6 rotate-180" />
            </Button>
          </div>
        </Card>

        {/* Or Divider */}
        <div className="text-center mb-8">
          <span className="text-gray-500">Or</span>
        </div>

        {/* Add from Contacts */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Add Quickly from Contacts</h3>
          <p className="text-gray-600 mb-6">Give us contact permissions</p>
          
          <Button 
            className="w-full h-14 gradient-primary text-white font-medium rounded-lg"
            onClick={handleContactPermission}
          >
            <UserPlus className="w-6 h-6 mr-2" />
            GIVE CONTACT PERMISSION
          </Button>
        </div>
      </div>
    </div>
  );
};