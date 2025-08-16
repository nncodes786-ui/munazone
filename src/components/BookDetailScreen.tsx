import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Users, 
  FileText, 
  MoreVertical, 
  Plus,
  Minus,
  Lock,
  Settings,
  Activity,
  Trash2,
  FileSpreadsheet
} from 'lucide-react';

interface BookDetailScreenProps {
  onBack: () => void;
  bookName?: string;
}

export const BookDetailScreen: React.FC<BookDetailScreenProps> = ({ 
  onBack,
  bookName = "Business Book"
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [balance] = useState(0);
  const [totalIn] = useState(0);
  const [totalOut] = useState(0);

  const menuItems = [
    { icon: Settings, label: 'Book Settings' },
    { icon: Activity, label: 'Book Activity' },
    { icon: Trash2, label: 'Delete All Entries', style: 'italic' },
    { icon: FileSpreadsheet, label: 'Excel Report', style: 'italic' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <div className="ml-4">
              <h1 className="text-lg font-semibold text-gray-900">{bookName}</h1>
              <p className="text-sm text-gray-500">Tap here for Book settings</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="icon">
              <Users className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon">
              <FileText className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setShowMenu(!showMenu)}
            >
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Balance Card */}
      <div className="px-6 py-6">
        <Card className="p-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Net Balance</h2>
              <span className="text-2xl font-bold text-gray-900">{balance}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Total In (+)</span>
              <span className="text-green-600 font-semibold">{totalIn}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Total Out (-)</span>
              <span className="text-red-600 font-semibold">{totalOut}</span>
            </div>
          </div>

          <div className="mt-6">
            <Button 
              variant="outline" 
              className="w-full text-primary border-primary hover:bg-primary/10"
            >
              VIEW REPORTS
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
            </Button>
          </div>
        </Card>

        {/* Privacy Notice */}
        <div className="flex items-center justify-center mb-8">
          <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center space-x-2">
            <Lock className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-700">Only you can see these entries</span>
          </div>
        </div>

        {/* Empty State */}
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Try adding your first entry</h3>
          <div className="flex justify-center mb-6">
            <ArrowLeft className="w-8 h-8 text-primary transform rotate-90" />
          </div>
        </div>
      </div>

      {/* Record Income/Expense Labels */}
      <div className="px-6 mb-6">
        <div className="flex justify-between text-center">
          <div className="flex-1">
            <p className="text-gray-600 mb-2">Record Income</p>
          </div>
          <div className="flex-1">
            <p className="text-gray-600 mb-2">Record Expense</p>
          </div>
        </div>
      </div>

      {/* Cash In/Out Buttons */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t">
        <div className="flex space-x-4">
          <Button className="flex-1 h-14 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg">
            <Plus className="w-6 h-6 mr-2" />
            CASH IN
          </Button>
          <Button className="flex-1 h-14 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg">
            <Minus className="w-6 h-6 mr-2" />
            CASH OUT
          </Button>
        </div>
      </div>

      {/* Menu Dropdown */}
      {showMenu && (
        <div className="absolute top-16 right-6 z-50">
          <Card className="w-48 p-2 shadow-lg">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Button
                  key={index}
                  variant="ghost"
                  className={`w-full justify-start p-3 h-auto ${
                    item.style === 'italic' ? 'italic' : ''
                  }`}
                  onClick={() => setShowMenu(false)}
                >
                  <Icon className="w-4 h-4 mr-3" />
                  {item.label}
                </Button>
              );
            })}
          </Card>
        </div>
      )}

      {/* Overlay to close menu */}
      {showMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  );
};