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
  FileSpreadsheet,
  Calendar,
  DollarSign
} from 'lucide-react';
import { useBookEntries } from '@/hooks/useBooks';
import { AddEntryDialog } from './AddEntryDialog';
import { EditEntryDialog } from './EditEntryDialog';
import { ShareBookDialog } from './ShareBookDialog';
import { format } from 'date-fns';

interface BookDetailScreenProps {
  bookId: string;
  bookName: string;
  onBack: () => void;
  onViewReports?: () => void;
  onBookSettings?: () => void;
  onBookActivity?: () => void;
}

export const BookDetailScreen: React.FC<BookDetailScreenProps> = ({ 
  bookId,
  bookName,
  onBack,
  onViewReports,
  onBookSettings,
  onBookActivity
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showAddEntry, setShowAddEntry] = useState<'cash_in' | 'cash_out' | null>(null);
  const { entries, summary, loading } = useBookEntries(bookId);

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
              <span className={`text-2xl font-bold ${
                summary.net_balance >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {summary.net_balance.toFixed(2)}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Total In (+)</span>
              <span className="text-green-600 font-semibold">{summary.total_in.toFixed(2)}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Total Out (-)</span>
              <span className="text-red-600 font-semibold">{summary.total_out.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-6">
            <Button 
              variant="outline" 
              className="w-full text-primary border-primary hover:bg-primary/10"
              onClick={onViewReports}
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

        {/* Entries List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading entries...</p>
          </div>
        ) : entries.length > 0 ? (
          <div className="space-y-4 mb-32">
            {entries.map((entry) => (
              <Card key={entry.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`rounded-full p-2 ${
                      entry.type === 'cash_in' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {entry.type === 'cash_in' ? (
                        <Plus className={`w-4 h-4 text-green-600`} />
                      ) : (
                        <Minus className={`w-4 h-4 text-red-600`} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {entry.description || entry.category || (entry.type === 'cash_in' ? 'Cash In' : 'Cash Out')}
                      </h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="w-3 h-3" />
                        <span>{format(new Date(entry.date), 'MMM dd, yyyy')}</span>
                        {entry.category && (
                          <>
                            <span>•</span>
                            <span>{entry.category}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      entry.type === 'cash_in' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {entry.type === 'cash_in' ? '+' : '-'}{entry.amount.toFixed(2)}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 mb-32">
            <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No entries yet</h3>
            <p className="text-gray-500 mb-6">Start by adding your first cash in or cash out entry</p>
            <div className="flex justify-center mb-6">
              <ArrowLeft className="w-8 h-8 text-primary transform rotate-90" />
            </div>
          </div>
        )}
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
          <Button 
            className="flex-1 h-14 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg"
            onClick={() => setShowAddEntry('cash_in')}
          >
            <Plus className="w-6 h-6 mr-2" />
            CASH IN
          </Button>
          <Button 
            className="flex-1 h-14 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg"
            onClick={() => setShowAddEntry('cash_out')}
          >
            <Minus className="w-6 h-6 mr-2" />
            CASH OUT
          </Button>
        </div>
      </div>

      {/* Add Entry Dialog */}
      {showAddEntry && (
        <AddEntryDialog
          bookId={bookId}
          type={showAddEntry}
          open={!!showAddEntry}
          onClose={() => setShowAddEntry(null)}
        />
      )}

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
                  onClick={() => {
                    setShowMenu(false);
                    if (item.label === 'Book Settings') onBookSettings?.();
                    else if (item.label === 'Book Activity') onBookActivity?.();
                    else if (item.label === 'Excel Report') onViewReports?.();
                  }}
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