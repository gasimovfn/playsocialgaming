import React, { useState } from 'react';
import Header from './components/Header';
import GameGrid from './components/GameGrid';
import AgeVerification from './components/AgeVerification';
import LegalDisclaimer from './components/LegalDisclaimer';
import TermsOfService from './components/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy';
import ResponsibleGaming from './components/ResponsibleGaming';
import UserProfile from './components/UserProfile';
import Settings from './components/Settings';
import GameModal from './components/GameModal';
import Footer from './components/Footer';

function App() {
  const [isAgeVerified, setIsAgeVerified] = useState(false);
  const [showLegal, setShowLegal] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showResponsible, setShowResponsible] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedGame, setSelectedGame] = useState<any>(null);
  const [userCoins, setUserCoins] = useState(10000);

  if (!isAgeVerified) {
    return <AgeVerification onVerify={() => setIsAgeVerified(true)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <Header 
        onShowLegal={() => setShowLegal(true)}
        onShowProfile={() => setShowProfile(true)}
        onShowSettings={() => setShowSettings(true)}
        userCoins={userCoins}
      />
      
      {showLegal && (
        <LegalDisclaimer 
          onClose={() => setShowLegal(false)}
          onShowTerms={() => { setShowLegal(false); setShowTerms(true); }}
          onShowPrivacy={() => { setShowLegal(false); setShowPrivacy(true); }}
          onShowResponsible={() => { setShowLegal(false); setShowResponsible(true); }}
        />
      )}

      {showTerms && <TermsOfService onClose={() => setShowTerms(false)} />}
      {showPrivacy && <PrivacyPolicy onClose={() => setShowPrivacy(false)} />}
      {showResponsible && <ResponsibleGaming onClose={() => setShowResponsible(false)} />}
      {showProfile && <UserProfile onClose={() => setShowProfile(false)} userCoins={userCoins} />}
      {showSettings && <Settings onClose={() => setShowSettings(false)} />}
      {selectedGame && (
        <GameModal 
          game={selectedGame} 
          onClose={() => setSelectedGame(null)}
          userCoins={userCoins}
          setUserCoins={setUserCoins}
        />
      )}
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text mb-4">
            Social Casino Games
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Play your favorite casino games for fun! No real money gambling - just entertainment with virtual currency.
          </p>
        </div>

        <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 mb-8 max-w-4xl mx-auto">
          <p className="text-red-300 text-center font-medium">
            ⚠️ These games are for entertainment only and do not offer real money gambling or prizes of real-world value. 
            Virtual currency has no real-world value and cannot be redeemed for real money or prizes.
          </p>
        </div>

        <GameGrid onGameSelect={setSelectedGame} />
      </main>

      <Footer 
        onShowTerms={() => setShowTerms(true)}
        onShowPrivacy={() => setShowPrivacy(true)}
        onShowResponsible={() => setShowResponsible(true)}
      />
    </div>
  );
}

export default App;