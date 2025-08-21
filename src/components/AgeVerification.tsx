import React, { useState } from 'react';
import { AlertTriangle, Calendar } from 'lucide-react';

interface AgeVerificationProps {
  onVerify: () => void;
}

const AgeVerification: React.FC<AgeVerificationProps> = ({ onVerify }) => {
  const [birthDate, setBirthDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!birthDate) {
      setError('Please enter your birth date');
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }

    if (age < 21) {
      setError('You must be 21 or older to access this site');
      return;
    }

    onVerify();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-black/30 backdrop-blur-lg rounded-2xl border border-white/20 p-8">
        <div className="text-center mb-8">
          <div className="bg-yellow-500/20 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <AlertTriangle className="w-10 h-10 text-yellow-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Age Verification Required</h1>
          <p className="text-gray-300">
            You must be 21 years or older to access this social casino website
          </p>
        </div>

        <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 mb-6">
          <h3 className="text-red-300 font-semibold mb-2">Important Notice:</h3>
          <ul className="text-red-200 text-sm space-y-1">
            <li>• This site is for entertainment purposes only</li>
            <li>• No real money gambling is offered</li>
            <li>• Virtual currency has no real-world value</li>
            <li>• Must be 21+ to play social casino games</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="birthDate" className="block text-sm font-medium text-gray-300 mb-2">
              Enter your birth date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="date"
                id="birthDate"
                value={birthDate}
                onChange={(e) => {
                  setBirthDate(e.target.value);
                  setError('');
                }}
                className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 focus:outline-none"
                max={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3">
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold py-3 px-6 rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-all duration-200 transform hover:scale-105"
          >
            Verify Age & Enter
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-6 text-center">
          By entering, you confirm you are 21+ and agree to our Terms of Service
        </p>
      </div>
    </div>
  );
};

export default AgeVerification;