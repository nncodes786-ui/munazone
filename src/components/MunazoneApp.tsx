
import React, { useState, useEffect } from 'react';
import { Layout } from './Layout';
import { AuthScreen } from './AuthScreen';
import { VerificationScreen } from './VerificationScreen';
import { ProfileSetupScreen } from './ProfileSetupScreen';
import { BusinessSetupScreen } from './BusinessSetupScreen';
import { DashboardScreen } from './DashboardScreen';
import { HelpSupportScreen } from './HelpSupportScreen';
import { SettingsScreen } from './SettingsScreen';
import { AddTeamMemberScreen } from './AddTeamMemberScreen';
import { SubscriptionScreen } from './SubscriptionScreen';
import { BookDetailScreen } from './BookDetailScreen';
import { GenerateReportScreen } from './GenerateReportScreen';
import { useAuth } from '@/hooks/useAuth';
import { Loader2 } from 'lucide-react';

type Screen = 
  | 'verification' 
  | 'profile-setup' 
  | 'business-setup' 
  | 'dashboard' 
  | 'help' 
  | 'settings'
  | 'add-team-member'
  | 'subscription'
  | 'book-detail'
  | 'generate-report'
  | 'profile-edit'
  | 'business-settings'
  | 'app-settings'
  | 'book-settings'
  | 'book-activity';

export const MunazoneApp: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('verification');
  const [activeTab, setActiveTab] = useState('cashbooks');
  const [selectedBook, setSelectedBook] = useState<{id: string, name: string} | null>(null);

  // Determine the appropriate screen based on user and profile state
  useEffect(() => {
    if (!loading && user) {
      if (!profile) {
        // Profile doesn't exist, show profile setup
        setCurrentScreen('profile-setup');
      } else if (!profile.full_name) {
        // Profile exists but incomplete, show profile setup
        setCurrentScreen('profile-setup');
      } else if (profile.business_name === null) {
        // User indicated no business, go straight to dashboard
        setCurrentScreen('dashboard');
        setActiveTab('cashbooks');
      } else if (!profile.business_name) {
        // User has name but no business setup yet
        setCurrentScreen('business-setup');
      } else {
        // Everything is set up, show dashboard
        setCurrentScreen('dashboard');
        setActiveTab('cashbooks');
      }
    }
  }, [user, profile, loading]);

  // Show loading spinner while checking auth status
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Show auth screen if user is not logged in
  if (!user) {
    return <AuthScreen />;
  }

  const handleNext = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    switch (tab) {
      case 'cashbooks':
        setCurrentScreen('dashboard');
        break;
      case 'help':
        setCurrentScreen('help');
        break;
      case 'settings':
        setCurrentScreen('settings');
        break;
    }
  };

  // Early screens without layout
  if (currentScreen === 'verification') {
    return (
      <VerificationScreen onNext={() => handleNext('profile-setup')} />
    );
  }

  if (currentScreen === 'profile-setup') {
    return (
      <ProfileSetupScreen onNext={() => {
        // Check if user needs business setup or can go to dashboard
        if (profile?.business_name === null) {
          handleNext('dashboard');
        } else {
          handleNext('business-setup');
        }
      }} />
    );
  }

  if (currentScreen === 'business-setup') {
    return (
      <BusinessSetupScreen 
        onNext={() => {
          setActiveTab('cashbooks');
          handleNext('dashboard');
        }}
        onBack={() => handleNext('profile-setup')}
      />
    );
  }

  // Screens without layout
  if (currentScreen === 'add-team-member') {
    return <AddTeamMemberScreen onBack={() => handleNext('settings')} />;
  }

  if (currentScreen === 'subscription') {
    return <SubscriptionScreen onBack={() => handleNext('dashboard')} variant="recommended" />;
  }

  if (currentScreen === 'book-detail') {
    return <BookDetailScreen 
      bookId={selectedBook?.id || ''} 
      bookName={selectedBook?.name || 'Book'} 
      onBack={() => handleNext('dashboard')}
      onViewReports={() => handleNext('generate-report')}
      onBookSettings={() => handleNext('book-settings')}
      onBookActivity={() => handleNext('book-activity')}
    />;
  }

  if (currentScreen === 'generate-report') {
    return <GenerateReportScreen onBack={() => handleNext('book-detail')} />;
  }

  if (currentScreen === 'profile-edit') {
    return <ProfileSetupScreen onNext={() => handleNext('settings')} />;
  }

  if (currentScreen === 'business-settings') {
    return <BusinessSetupScreen onNext={() => handleNext('settings')} onBack={() => handleNext('settings')} />;
  }

  if (currentScreen === 'app-settings') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">App Settings</h1>
          <p className="text-gray-600">Coming soon...</p>
        </div>
      </div>
    );
  }

  if (currentScreen === 'book-settings') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">Book Settings</h1>
          <p className="text-gray-600">Coming soon...</p>
        </div>
      </div>
    );
  }

  if (currentScreen === 'book-activity') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">Book Activity</h1>
          <p className="text-gray-600">Coming soon...</p>
        </div>
      </div>
    );
  }

  // Main app screens with layout
  return (
    <Layout activeTab={activeTab} onTabChange={handleTabChange}>
      {currentScreen === 'dashboard' && (
        <DashboardScreen 
          businessName={profile?.business_name || profile?.full_name || 'Your Business'}
          onOpenBook={(bookId: string, bookName: string) => {
            setSelectedBook({ id: bookId, name: bookName });
            handleNext('book-detail');
          }}
          onSubscribe={() => handleNext('subscription')}
        />
      )}
      {currentScreen === 'help' && <HelpSupportScreen />}
      {currentScreen === 'settings' && (
        <SettingsScreen 
          onAddTeamMember={() => handleNext('add-team-member')}
          onProfile={() => handleNext('profile-edit')}
          onBusinessSettings={() => handleNext('business-settings')}
          onAppSettings={() => handleNext('app-settings')}
        />
      )}
    </Layout>
  );
};
