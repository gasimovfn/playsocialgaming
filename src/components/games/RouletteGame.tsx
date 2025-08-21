import React, { useState } from 'react';
import { Play, RotateCcw, Circle } from 'lucide-react';

interface RouletteGameProps {
  bet: number;
  setBet: (bet: number) => void;
  userCoins: number;
  setUserCoins: (coins: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

const RouletteGame: React.FC<RouletteGameProps> = ({ 
  bet, 
  setBet, 
  userCoins, 
  setUserCoins, 
  isPlaying, 
  setIsPlaying 
}) => {
  const [selectedBets, setSelectedBets] = useState<{[key: string]: number}>({});
  const [spinning, setSpinning] = useState(false);
  const [winningNumber, setWinningNumber] = useState<number | null>(null);
  const [message, setMessage] = useState('Place your bets and spin!');
  const [lastWin, setLastWin] = useState(0);

  const numbers = Array.from({ length: 37 }, (_, i) => i); // 0-36
  const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  const blackNumbers = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];

  const betTypes = {
    'Red': { payout: 2, check: (num: number) => redNumbers.includes(num) },
    'Black': { payout: 2, check: (num: number) => blackNumbers.includes(num) },
    'Even': { payout: 2, check: (num: number) => num > 0 && num % 2 === 0 },
    'Odd': { payout: 2, check: (num: number) => num > 0 && num % 2 === 1 },
    '1-18': { payout: 2, check: (num: number) => num >= 1 && num <= 18 },
    '19-36': { payout: 2, check: (num: number) => num >= 19 && num <= 36 },
    '1st 12': { payout: 3, check: (num: number) => num >= 1 && num <= 12 },
    '2nd 12': { payout: 3, check: (num: number) => num >= 13 && num <= 24 },
    '3rd 12': { payout: 3, check: (num: number) => num >= 25 && num <= 36 },
  };

  const placeBet = (betType: string) => {
    if (userCoins < bet) {
      setMessage('Not enough coins!');
      return;
    }

    setSelectedBets(prev => ({
      ...prev,
      [betType]: (prev[betType] || 0) + bet
    }));
    setUserCoins(userCoins - bet);
  };

  const placeNumberBet = (number: number) => {
    if (userCoins < bet) {
      setMessage('Not enough coins!');
      return;
    }

    setSelectedBets(prev => ({
      ...prev,
      [`Number ${number}`]: (prev[`Number ${number}`] || 0) + bet
    }));
    setUserCoins(userCoins - bet);
  };

  const spin = () => {
    if (Object.keys(selectedBets).length === 0) {
      setMessage('Place at least one bet!');
      return;
    }

    setSpinning(true);
    setIsPlaying(true);
    setMessage('Spinning...');

    setTimeout(() => {
      const result = Math.floor(Math.random() * 37);
      setWinningNumber(result);
      setSpinning(false);
      setIsPlaying(false);

      let totalWin = 0;

      // Check all bets
      Object.entries(selectedBets).forEach(([betName, betAmount]) => {
        if (betName.startsWith('Number ')) {
          const number = parseInt(betName.split(' ')[1]);
          if (number === result) {
            totalWin += betAmount * 36; // 35:1 payout + original bet
          }
        } else {
          const betType = betTypes[betName as keyof typeof betTypes];
          if (betType && betType.check(result)) {
            totalWin += betAmount * betType.payout;
          }
        }
      });

      if (totalWin > 0) {
        setUserCoins(prev => prev + totalWin);
        setLastWin(totalWin);
        setMessage(`🎉 Number ${result}! You won ${totalWin} coins!`);
      } else {
        setLastWin(0);
        setMessage(`Number ${result}. Better luck next time!`);
      }
    }, 3000);
  };

  const clearBets = () => {
    // Return bet amounts to user
    const totalBets = Object.values(selectedBets).reduce((sum, amount) => sum + amount, 0);
    setUserCoins(prev => prev + totalBets);
    setSelectedBets({});
    setMessage('Bets cleared!');
  };

  const newGame = () => {
    setSelectedBets({});
    setWinningNumber(null);
    setMessage('Place your bets and spin!');
    setLastWin(0);
  };

  const getNumberColor = (num: number) => {
    if (num === 0) return 'bg-green-600';
    if (redNumbers.includes(num)) return 'bg-red-600';
    return 'bg-black';
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-4">European Roulette</h3>
        <p className="text-gray-300 mb-4">{message}</p>
        
        {winningNumber !== null && (
          <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-center space-x-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${getNumberColor(winningNumber)}`}>
                {winningNumber}
              </div>
              <div>
                <p className="text-yellow-300 font-bold">Winning Number: {winningNumber}</p>
                {lastWin > 0 && <p className="text-green-400">Won: {lastWin} coins</p>}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Roulette Wheel Visual */}
      <div className="flex justify-center mb-6">
        <div className={`w-32 h-32 rounded-full border-8 border-yellow-400 bg-gradient-to-br from-green-800 to-green-900 flex items-center justify-center ${spinning ? 'animate-spin' : ''}`}>
          <Circle className="w-16 h-16 text-yellow-400" />
        </div>
      </div>

      {/* Number Grid */}
      <div className="bg-green-800 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-13 gap-1 mb-4">
          {/* Zero */}
          <div 
            className="col-span-13 bg-green-600 text-white text-center py-2 rounded cursor-pointer hover:bg-green-500 transition-colors"
            onClick={() => placeNumberBet(0)}
          >
            0
          </div>
          
          {/* Numbers 1-36 */}
          {Array.from({ length: 36 }, (_, i) => i + 1).map(num => (
            <div
              key={num}
              className={`${getNumberColor(num)} text-white text-center py-2 rounded cursor-pointer hover:opacity-80 transition-opacity text-sm font-bold`}
              onClick={() => placeNumberBet(num)}
            >
              {num}
            </div>
          ))}
        </div>

        {/* Outside Bets */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <button
            onClick={() => placeBet('1st 12')}
            className="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded transition-colors"
          >
            1st 12
          </button>
          <button
            onClick={() => placeBet('2nd 12')}
            className="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded transition-colors"
          >
            2nd 12
          </button>
          <button
            onClick={() => placeBet('3rd 12')}
            className="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded transition-colors"
          >
            3rd 12
          </button>
        </div>

        <div className="grid grid-cols-6 gap-2">
          <button
            onClick={() => placeBet('1-18')}
            className="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded transition-colors text-sm"
          >
            1-18
          </button>
          <button
            onClick={() => placeBet('Even')}
            className="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded transition-colors text-sm"
          >
            Even
          </button>
          <button
            onClick={() => placeBet('Red')}
            className="bg-red-600 hover:bg-red-500 text-white py-2 rounded transition-colors text-sm"
          >
            Red
          </button>
          <button
            onClick={() => placeBet('Black')}
            className="bg-black hover:bg-gray-800 text-white py-2 rounded transition-colors text-sm"
          >
            Black
          </button>
          <button
            onClick={() => placeBet('Odd')}
            className="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded transition-colors text-sm"
          >
            Odd
          </button>
          <button
            onClick={() => placeBet('19-36')}
            className="bg-gray-700 hover:bg-gray-600 text-white py-2 rounded transition-colors text-sm"
          >
            19-36
          </button>
        </div>
      </div>

      {/* Current Bets */}
      {Object.keys(selectedBets).length > 0 && (
        <div className="bg-gray-800/50 rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">Current Bets:</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
            {Object.entries(selectedBets).map(([betName, amount]) => (
              <div key={betName} className="bg-gray-700/50 rounded p-2 flex justify-between">
                <span className="text-gray-300">{betName}</span>
                <span className="text-yellow-400 font-bold">{amount}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-2">
            Total bet: {Object.values(selectedBets).reduce((sum, amount) => sum + amount, 0)} coins
          </p>
        </div>
      )}

      {/* Game Controls */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={spin}
          disabled={spinning || Object.keys(selectedBets).length === 0}
          className={`px-6 py-3 rounded-full font-bold flex items-center space-x-2 transition-all ${
            spinning || Object.keys(selectedBets).length === 0
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-400 to-green-600 text-white hover:from-green-500 hover:to-green-700'
          }`}
        >
          {spinning ? (
            <>
              <RotateCcw className="w-5 h-5 animate-spin" />
              <span>Spinning...</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              <span>Spin</span>
            </>
          )}
        </button>

        {Object.keys(selectedBets).length > 0 && !spinning && (
          <button
            onClick={clearBets}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold transition-colors"
          >
            Clear Bets
          </button>
        )}

        {winningNumber !== null && !spinning && (
          <button
            onClick={newGame}
            className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black rounded-full font-bold hover:from-yellow-500 hover:to-yellow-700 transition-all flex items-center space-x-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>New Game</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default RouletteGame;