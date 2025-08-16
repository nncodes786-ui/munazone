import React from 'react';
import { CheckCircle } from 'lucide-react';

interface VerificationScreenProps {
  onNext: () => void;
}

export const VerificationScreen: React.FC<VerificationScreenProps> = ({ onNext }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="bg-success text-success-foreground px-6 py-3 rounded-full mb-8">
        <span className="font-medium">Verification Successful!</span>
      </div>
      
      <div className="bg-primary rounded-full p-8 mb-8 shadow-medium">
        <CheckCircle className="w-16 h-16 text-primary-foreground" />
      </div>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Munazone</h1>
        <p className="text-gray-500">Your cashbook app is ready to use!</p>
      </div>
    </div>
  );
};