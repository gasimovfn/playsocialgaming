import React, { useState, useEffect } from 'react';
import { X, Coins, RotateCcw, Play, Pause } from 'lucide-react';
import SlotsGame from './games/SlotsGame';
import BlackjackGame from './games/BlackjackGame';
import PokerGame from './games/PokerGame';
import RouletteGame from './games/RouletteGame';
import BaccaratGame from './games/BaccaratGame';

interface GameModalProps {
  game: any;
  onClose: () => void;
  userCoins: number;
  setUserCoins: (coins: number) => void;
}

const GameModal: React.FC<GameModalProps> = ({ game, onClose, userCoins, setUserCoins }) => {
  const [bet, setBet] = useState(10);
  const [isPlaying, setIsPlaying] = useState(false);

  const renderGame = () => {
    const gameProps = {
      bet,
      setBet,
      userCoins,
      setUserCoins,
      isPlaying,
      setIsPlaying
    };

    switch (game.type) {
      case 'slots':
        return <SlotsGame {...gameProps} />;
      case 'blackjack':
        return <BlackjackGame {...gameProps} />;
      case 'poker':
        return <PokerGame {...gameProps} />;
      case 'roulette':
        return <RouletteGame {...gameProps} />;
      case 'baccarat':
        return <BaccaratGame {...gameProps} />;
      default:
        return <SlotsGame {...gameProps} />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full bg-black/90 backdrop-blur-lg rounded-2xl border border-white/20 max-h-[95vh] overflow-y-auto">
        <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-white/20 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 p-2 rounded-full">
              <game.icon className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{game.name}</h2>
              <p className="text-gray-400 text-sm">{game.description}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-yellow-500/20 px-4 py-2 rounded-full flex items-center space-x-2">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="text-white font-medium">{userCoins.toLocaleString()}</span>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Game Disclaimer */}
          <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-3 mb-6">
            <p className="text-red-300 text-sm text-center">
              ⚠️ This game uses virtual currency only. No real money gambling. Virtual currency has no real-world value.
            </p>
          </div>

          {/* Betting Controls */}
          <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Betting Controls</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setBet(Math.max(1, bet - 5))}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-colors"
                >
                  -5
                </button>
                <div className="bg-gray-700 px-4 py-2 rounded">
                  <span className="text-white font-medium">Bet: {bet}</span>
                </div>
                <button
                  onClick={() => setBet(Math.min(userCoins, bet + 5))}
                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition-colors"
                >
                  +5
                </button>
              </div>
            </div>
            
            <div className="flex space-x-2">
              {[1, 5, 10, 25, 50, 100].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setBet(Math.min(userCoins, amount))}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    bet === amount
                      ? 'bg-yellow-600 text-black'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  {amount}
                </button>
              ))}
              <button
                onClick={() => setBet(Math.min(userCoins, Math.floor(userCoins / 2)))}
                className="px-3 py-1 rounded text-sm bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                Half
              </button>
              <button
                onClick={() => setBet(userCoins)}
                className="px-3 py-1 rounded text-sm bg-purple-600 hover:bg-purple-700 text-white transition-colors"
              >
                Max
              </button>
            </div>
          </div>

          {/* Game Area */}
          <div className="bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-2xl p-6 border border-white/10">
            {renderGame()}
          </div>

          {/* Game Rules */}
          <div className="mt-6 bg-gray-800/50 rounded-lg p-4">
            <h3 className="text-white font-semibold mb-2">How to Play</h3>
            <p className="text-gray-300 text-sm">
              {game.type === 'slots' && "Click spin to play! Match symbols across paylines to win virtual coins."}
              {game.type === 'blackjack' && "Get as close to 21 as possible without going over. Beat the dealer to win!"}
              {game.type === 'poker' && "Make the best 5-card hand possible. Higher hands win more virtual coins."}
              {game.type === 'roulette' && "Place your bet and spin the wheel. Guess where the ball will land!"}
              {game.type === 'baccarat' && "Bet on Player, Banker, or Tie. Closest to 9 wins the round."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameModal;