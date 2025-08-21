import React, { useState } from 'react';
import { Play, RotateCcw, Shuffle } from 'lucide-react';

interface PokerGameProps {
  bet: number;
  setBet: (bet: number) => void;
  userCoins: number;
  setUserCoins: (coins: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

interface Card {
  suit: string;
  value: string;
  numValue: number;
}

const PokerGame: React.FC<PokerGameProps> = ({ 
  bet, 
  setBet, 
  userCoins, 
  setUserCoins, 
  isPlaying, 
  setIsPlaying 
}) => {
  const [hand, setHand] = useState<Card[]>([]);
  const [held, setHeld] = useState<boolean[]>([false, false, false, false, false]);
  const [gameState, setGameState] = useState<'betting' | 'draw' | 'finished'>('betting');
  const [message, setMessage] = useState('Place your bet and click Deal!');
  const [handRank, setHandRank] = useState('');
  const [payout, setPayout] = useState(0);

  const suits = ['♠️', '♥️', '♦️', '♣️'];
  const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

  const payouts = {
    'Royal Flush': 800,
    'Straight Flush': 50,
    'Four of a Kind': 25,
    'Full House': 9,
    'Flush': 6,
    'Straight': 4,
    'Three of a Kind': 3,
    'Two Pair': 2,
    'Jacks or Better': 1,
  };

  const createDeck = (): Card[] => {
    const deck: Card[] = [];
    suits.forEach(suit => {
      values.forEach((value, index) => {
        deck.push({ suit, value, numValue: index + 2 });
      });
    });
    return deck.sort(() => Math.random() - 0.5);
  };

  const evaluateHand = (cards: Card[]): { rank: string; payout: number } => {
    const sortedCards = [...cards].sort((a, b) => a.numValue - b.numValue);
    const suits = cards.map(card => card.suit);
    const values = cards.map(card => card.numValue);
    
    const isFlush = suits.every(suit => suit === suits[0]);
    const isStraight = values.every((val, i) => i === 0 || val === values[i - 1] + 1) ||
                      (values.join('') === '2,3,4,5,14'); // A-2-3-4-5 straight
    
    const valueCounts = values.reduce((acc, val) => {
      acc[val] = (acc[val] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);
    
    const counts = Object.values(valueCounts).sort((a, b) => b - a);
    
    // Check for Royal Flush
    if (isFlush && isStraight && values.includes(14) && values.includes(13)) {
      return { rank: 'Royal Flush', payout: payouts['Royal Flush'] };
    }
    
    // Check for Straight Flush
    if (isFlush && isStraight) {
      return { rank: 'Straight Flush', payout: payouts['Straight Flush'] };
    }
    
    // Check for Four of a Kind
    if (counts[0] === 4) {
      return { rank: 'Four of a Kind', payout: payouts['Four of a Kind'] };
    }
    
    // Check for Full House
    if (counts[0] === 3 && counts[1] === 2) {
      return { rank: 'Full House', payout: payouts['Full House'] };
    }
    
    // Check for Flush
    if (isFlush) {
      return { rank: 'Flush', payout: payouts['Flush'] };
    }
    
    // Check for Straight
    if (isStraight) {
      return { rank: 'Straight', payout: payouts['Straight'] };
    }
    
    // Check for Three of a Kind
    if (counts[0] === 3) {
      return { rank: 'Three of a Kind', payout: payouts['Three of a Kind'] };
    }
    
    // Check for Two Pair
    if (counts[0] === 2 && counts[1] === 2) {
      return { rank: 'Two Pair', payout: payouts['Two Pair'] };
    }
    
    // Check for Jacks or Better
    if (counts[0] === 2) {
      const pairValue = Object.keys(valueCounts).find(key => valueCounts[parseInt(key)] === 2);
      if (pairValue && (parseInt(pairValue) >= 11 || parseInt(pairValue) === 14)) {
        return { rank: 'Jacks or Better', payout: payouts['Jacks or Better'] };
      }
    }
    
    return { rank: 'High Card', payout: 0 };
  };

  const deal = () => {
    if (userCoins < bet) {
      setMessage('Not enough coins!');
      return;
    }

    const deck = createDeck();
    const newHand = deck.slice(0, 5);
    
    setHand(newHand);
    setHeld([false, false, false, false, false]);
    setGameState('draw');
    setIsPlaying(true);
    setUserCoins(userCoins - bet);
    setMessage('Select cards to hold, then click Draw!');
    setHandRank('');
    setPayout(0);
  };

  const toggleHold = (index: number) => {
    const newHeld = [...held];
    newHeld[index] = !newHeld[index];
    setHeld(newHeld);
  };

  const draw = () => {
    const deck = createDeck();
    let deckIndex = 0;
    
    const newHand = hand.map((card, index) => {
      if (held[index]) {
        return card;
      } else {
        return deck[deckIndex++];
      }
    });
    
    setHand(newHand);
    
    const result = evaluateHand(newHand);
    setHandRank(result.rank);
    setPayout(result.payout);
    
    if (result.payout > 0) {
      const winAmount = result.payout * bet;
      setUserCoins(prev => prev + winAmount);
      setMessage(`${result.rank}! You won ${winAmount} coins!`);
    } else {
      setMessage(`${result.rank}. Better luck next time!`);
    }
    
    setGameState('finished');
    setIsPlaying(false);
  };

  const newGame = () => {
    setHand([]);
    setHeld([false, false, false, false, false]);
    setGameState('betting');
    setMessage('Place your bet and click Deal!');
    setHandRank('');
    setPayout(0);
  };

  const renderCard = (card: Card, index: number) => (
    <div className="relative">
      <div 
        className={`w-16 h-24 bg-white rounded-lg border-2 flex flex-col items-center justify-center text-black font-bold shadow-lg cursor-pointer transition-all ${
          held[index] ? 'border-yellow-400 transform -translate-y-2' : 'border-gray-300 hover:border-blue-400'
        }`}
        onClick={() => gameState === 'draw' && toggleHold(index)}
      >
        <div className={`text-lg ${card.suit === '♥️' || card.suit === '♦️' ? 'text-red-500' : 'text-black'}`}>
          {card.value}
        </div>
        <div className={`text-xl ${card.suit === '♥️' || card.suit === '♦️' ? 'text-red-500' : 'text-black'}`}>
          {card.suit}
        </div>
      </div>
      {held[index] && (
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black text-xs px-2 py-1 rounded font-bold">
          HELD
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-4">Video Poker - Jacks or Better</h3>
        <p className="text-gray-300 mb-4">{message}</p>
        {handRank && (
          <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-3 mb-4">
            <p className="text-blue-300 font-bold text-lg">{handRank}</p>
            {payout > 0 && <p className="text-yellow-400">Payout: {payout}x bet</p>}
          </div>
        )}
      </div>

      {/* Hand */}
      <div className="flex justify-center space-x-2 mb-6">
        {hand.map((card, index) => (
          <div key={index}>
            {renderCard(card, index)}
          </div>
        ))}
      </div>

      {/* Game Controls */}
      <div className="flex justify-center space-x-4">
        {gameState === 'betting' && (
          <button
            onClick={deal}
            disabled={userCoins < bet}
            className={`px-6 py-3 rounded-full font-bold flex items-center space-x-2 transition-all ${
              userCoins < bet
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-400 to-green-600 text-white hover:from-green-500 hover:to-green-700'
            }`}
          >
            <Play className="w-5 h-5" />
            <span>Deal ({bet} coins)</span>
          </button>
        )}

        {gameState === 'draw' && (
          <button
            onClick={draw}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-colors flex items-center space-x-2"
          >
            <Shuffle className="w-5 h-5" />
            <span>Draw</span>
          </button>
        )}

        {gameState === 'finished' && (
          <button
            onClick={newGame}
            className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black rounded-full font-bold hover:from-yellow-500 hover:to-yellow-700 transition-all flex items-center space-x-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>New Game</span>
          </button>
        )}
      </div>

      <div className="bg-gray-800/50 rounded-lg p-4">
        <h5 className="text-white font-semibold mb-3">Paytable (per coin bet)</h5>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
          {Object.entries(payouts).map(([hand, multiplier]) => (
            <div key={hand} className="flex justify-between bg-gray-700/50 rounded p-2">
              <span className="text-gray-300">{hand}</span>
              <span className="text-yellow-400 font-bold">{multiplier}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokerGame;