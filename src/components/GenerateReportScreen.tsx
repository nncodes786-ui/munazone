import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Settings,
  Info,
  Users,
  X,
  Grid3X3,
  FileText
} from 'lucide-react';

interface ReportType {
  id: string;
  name: string;
  description: string;
}

interface GenerateReportScreenProps {
  onBack: () => void;
}

export const GenerateReportScreen: React.FC<GenerateReportScreenProps> = ({ onBack }) => {
  const [selectedReportType, setSelectedReportType] = useState('all-entries');
  const [showTeamFeature, setShowTeamFeature] = useState(true);

  const reportTypes: ReportType[] = [
    {
      id: 'all-entries',
      name: 'All Entries Report',
      description: 'List of all entries and details'
    },
    {
      id: 'contact-wise',
      name: 'Contact-wise summary',
      description: 'Contact-wise total in, out & balance'
    },
    {
      id: 'category-wise',
      name: 'Category-wise summary',
      description: 'Income & expenses of all categories'
    },
    {
      id: 'payment-modes',
      name: 'Payment Modes summary',
      description: 'Income & expenses by all payment modes'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-lg font-semibold text-gray-900 ml-4">Generate Report</h1>
          </div>
          <div className="relative">
            <Button variant="ghost" size="icon">
              <Settings className="w-6 h-6" />
            </Button>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Subscription Required Banner */}
        <Card className="p-4 mb-6 bg-orange-50 border-orange-200">
          <div className="flex items-start space-x-3">
            <Info className="w-6 h-6 text-orange-600 mt-1" />
            <div className="flex-1">
              <h3 className="font-semibold text-orange-800 mb-1">Subscription Required</h3>
              <p className="text-sm text-orange-700 mb-3">
                Please purchase a subscription to make entries. You can only download reports without a subscription as CashBook is going premium.
              </p>
            </div>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </Button>
          </div>
        </Card>

        {/* Browse Plans Button */}
        <div className="mb-6">
          <Button className="w-full h-12 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg">
            BROWSE PLANS
          </Button>
        </div>

        {/* Team Feature Banner */}
        {showTeamFeature && (
          <Card className="p-4 mb-6 bg-blue-50 border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Users className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-blue-800">Share books with multiple members</h3>
                  <p className="text-sm text-blue-600">Tap here to know more</p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setShowTeamFeature(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </Card>
        )}

        {/* Report Configuration */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Report will be generated for</h3>
          
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-gray-600 text-sm mb-1">Duration</p>
              <p className="text-primary font-semibold">All Time</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Entry Type</p>
              <p className="text-primary font-semibold">All</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Payment Mode</p>
              <p className="text-primary font-semibold">All</p>
            </div>
          </div>

          <div>
            <p className="text-gray-600 text-sm mb-1">Search Term</p>
            <p className="text-primary font-semibold">None</p>
          </div>
        </div>

        {/* Select Report Type */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Report Type</h3>
          
          <div className="space-y-3">
            {reportTypes.map((reportType) => (
              <Card 
                key={reportType.id}
                className={`p-4 cursor-pointer transition-all ${
                  selectedReportType === reportType.id 
                    ? 'border-primary bg-primary/5' 
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedReportType(reportType.id)}
              >
                <div className="flex items-center space-x-3">
                  <div 
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedReportType === reportType.id
                        ? 'border-primary bg-primary'
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedReportType === reportType.id && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{reportType.name}</h4>
                    <p className="text-sm text-gray-500">{reportType.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Generate Buttons */}
        <div className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full h-12 border-primary text-primary hover:bg-primary/10"
          >
            <Grid3X3 className="w-5 h-5 mr-2" />
            GENERATE EXCEL
          </Button>
          
          <Button className="w-full h-12 gradient-primary text-white font-semibold rounded-lg">
            <FileText className="w-5 h-5 mr-2" />
            GENERATE PDF
          </Button>
        </div>
      </div>
    </div>
  );
};