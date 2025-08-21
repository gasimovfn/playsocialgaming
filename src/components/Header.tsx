import React from 'react';
import { Coins, User, Settings, Info } from 'lucide-react';

interface HeaderProps {
  onShowLegal: () => void;
  onShowProfile: () => void;
  onShowSettings: () => void;
  userCoins: number;
}

const Header: React.FC<HeaderProps> = ({ onShowLegal, onShowProfile, onShowSettings, userCoins }) => {
  return (
    <header className="bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 p-2 rounded-full">
              <Coins className="w-8 h-8 text-black" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">PlayCasino</h1>
              <p className="text-sm text-gray-400">Social Gaming</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <a href="#games" className="text-white hover:text-yellow-400 transition-colors">
              Games
            </a>
            <button
              onClick={onShowLegal}
              className="text-white hover:text-yellow-400 transition-colors flex items-center space-x-1"
            >
              <Info className="w-4 h-4" />
              <span>Legal Info</span>
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="bg-gray-800/50 px-4 py-2 rounded-full flex items-center space-x-2">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="text-white font-medium">{userCoins.toLocaleString()}</span>
            </div>
            <button 
              onClick={onShowProfile}
              className="bg-gray-800/50 hover:bg-gray-700/50 p-2 rounded-full transition-colors"
            >
              <User className="w-5 h-5 text-white" />
            </button>
            <button 
              onClick={onShowSettings}
              className="bg-gray-800/50 hover:bg-gray-700/50 p-2 rounded-full transition-colors"
            >
              <Settings className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;