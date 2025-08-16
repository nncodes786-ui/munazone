import React, { useState } from 'react';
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
  | 'generate-report';

export const MunazoneApp: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('verification');
  const [activeTab, setActiveTab] = useState('cashbooks');
  const [userData, setUserData] = useState({
    fullName: '',
    businessName: '',
  });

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

  const handleNext = (screen: Screen, data?: any) => {
    if (data) {
      setUserData(prev => ({ ...prev, ...data }));
    }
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
      <ProfileSetupScreen onNext={() => handleNext('business-setup')} />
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
    return <BookDetailScreen onBack={() => handleNext('dashboard')} />;
  }

  if (currentScreen === 'generate-report') {
    return <GenerateReportScreen onBack={() => handleNext('book-detail')} />;
  }

  // Main app screens with layout
  return (
    <Layout activeTab={activeTab} onTabChange={handleTabChange}>
      {currentScreen === 'dashboard' && (
        <DashboardScreen 
          businessName={userData.businessName}
          onOpenBook={() => handleNext('book-detail')}
          onSubscribe={() => handleNext('subscription')}
        />
      )}
      {currentScreen === 'help' && <HelpSupportScreen />}
      {currentScreen === 'settings' && (
        <SettingsScreen onAddTeamMember={() => handleNext('add-team-member')} />
      )}
    </Layout>
  );
};