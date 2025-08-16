import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Book, HelpCircle, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (value: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="pb-20">
        {children}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-transparent p-0 h-20">
            <TabsTrigger 
              value="cashbooks" 
              className="flex flex-col items-center gap-1 data-[state=active]:text-primary data-[state=active]:bg-primary-light h-full rounded-none border-0"
            >
              <Book size={24} />
              <span className="text-xs font-medium">Cashbooks</span>
            </TabsTrigger>
            <TabsTrigger 
              value="help" 
              className="flex flex-col items-center gap-1 data-[state=active]:text-primary data-[state=active]:bg-primary-light h-full rounded-none border-0"
            >
              <HelpCircle size={24} />
              <span className="text-xs font-medium">Help</span>
            </TabsTrigger>
            <TabsTrigger 
              value="settings" 
              className="flex flex-col items-center gap-1 data-[state=active]:text-primary data-[state=active]:bg-primary-light h-full rounded-none border-0"
            >
              <Settings size={24} />
              <span className="text-xs font-medium">Settings</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
};