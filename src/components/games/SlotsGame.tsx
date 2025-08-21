import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Zap } from 'lucide-react';

interface SlotsGameProps {
  bet: number;
  setBet: (bet: number) => void;
  userCoins: number;
  setUserCoins: (coins: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

const SlotsGame: React.FC<SlotsGameProps> = ({ 
  bet, 
  setBet, 
  userCoins, 
  setUserCoins, 
  isPlaying, 
  setIsPlaying 
}) => {
  const [reels, setReels] = useState(['🍒', '🍒', '🍒']);
  const [spinning, setSpinning] = useState(false);
  const [lastWin, setLastWin] = useState(0);
  const [message, setMessage] = useState('');

  const symbols = ['🍒', '🍋', '🍊', '🍇', '⭐', '💎', '🔔', '7️⃣'];
  const payouts = {
    '🍒🍒🍒': 5,
    '🍋🍋🍋': 10,
    '🍊🍊🍊': 15,
    '🍇🍇🍇': 20,
    '⭐⭐⭐': 50,
    '💎💎💎': 100,
    '🔔🔔🔔': 200,
    '7️⃣7️⃣7️⃣': 500,
  };

  const spin = () => {
    if (userCoins < bet) {
      setMessage('Not enough coins!');
      return;
    }

    setSpinning(true);
    setIsPlaying(true);
    setUserCoins(userCoins - bet);
    setMessage('Spinning...');

    // Animate spinning
    const spinInterval = setInterval(() => {
      setReels([
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)]
      ]);
    }, 100);

    setTimeout(() => {
      clearInterval(spinInterval);
      
      // Final result
      const finalReels = [
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)]
      ];
      
      setReels(finalReels);
      setSpinning(false);
      setIsPlaying(false);

      // Check for wins
      const combination = finalReels.join('');
      const payout = payouts[combination as keyof typeof payouts];
      
      if (payout) {
        const winAmount = payout * bet;
        setUserCoins(prev => prev + winAmount);
        setLastWin(winAmount);
        setMessage(`🎉 You won ${winAmount} coins!`);
      } else if (finalReels[0] === finalReels[1] || finalReels[1] === finalReels[2] || finalReels[0] === finalReels[2]) {
        const winAmount = bet;
        setUserCoins(prev => prev + winAmount);
        setLastWin(winAmount);
        setMessage(`Two matching symbols! Won ${winAmount} coins!`);
      } else {
        setLastWin(0);
        setMessage('Try again!');
      }
    }, 2000);
  };

  return (
    <div className="text-center space-y-6">
      <div className="bg-black/50 rounded-2xl p-8 border-2 border-yellow-500/30">
        <div className="flex justify-center space-x-4 mb-6">
          {reels.map((symbol, index) => (
            <div
              key={index}
              className={`w-24 h-24 bg-white rounded-lg flex items-center justify-center text-4xl border-4 border-yellow-400 ${
                spinning ? 'animate-spin' : ''
              }`}
            >
              {symbol}
            </div>
          ))}
        </div>

        <div className="mb-6">
          <p className="text-white text-lg font-semibold mb-2">{message}</p>
          {lastWin > 0 && (
            <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-3">
              <p className="text-green-300 font-bold">Last Win: {lastWin} coins</p>
            </div>
          )}
        </div>

        <button
          onClick={spin}
          disabled={spinning || userCoins < bet}
          className={`px-8 py-4 rounded-full font-bold text-lg flex items-center space-x-2 mx-auto transition-all ${
            spinning || userCoins < bet
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 transform hover:scale-105'
          }`}
        >
          {spinning ? (
            <>
              <RotateCcw className="w-6 h-6 animate-spin" />
              <span>Spinning...</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6" />
              <span>Spin ({bet} coins)</span>
            </>
          )}
        </button>
      </div>

      <div className="bg-gray-800/50 rounded-lg p-4">
        <h4 className="text-white font-semibold mb-3">Payouts (x bet amount)</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {Object.entries(payouts).map(([combo, multiplier]) => (
            <div key={combo} className="bg-gray-700/50 rounded p-2">
              <div className="text-lg mb-1">{combo.replace(/(.)/g, '$1 ')}</div>
              <div className="text-yellow-400 font-bold">{multiplier}x</div>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-xs mt-3">Two matching symbols = 1x bet</p>
      </div>
    </div>
  );
};

export default SlotsGame;