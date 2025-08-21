import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Plus, Minus } from 'lucide-react';

interface BlackjackGameProps {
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

const BlackjackGame: React.FC<BlackjackGameProps> = ({ 
  bet, 
  setBet, 
  userCoins, 
  setUserCoins, 
  isPlaying, 
  setIsPlaying 
}) => {
  const [playerCards, setPlayerCards] = useState<Card[]>([]);
  const [dealerCards, setDealerCards] = useState<Card[]>([]);
  const [gameState, setGameState] = useState<'betting' | 'playing' | 'dealer' | 'finished'>('betting');
  const [message, setMessage] = useState('Place your bet and click Deal!');
  const [playerScore, setPlayerScore] = useState(0);
  const [dealerScore, setDealerScore] = useState(0);
  const [showDealerCard, setShowDealerCard] = useState(false);

  const suits = ['♠️', '♥️', '♦️', '♣️'];
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

  const createDeck = (): Card[] => {
    const deck: Card[] = [];
    suits.forEach(suit => {
      values.forEach(value => {
        let numValue = parseInt(value);
        if (value === 'A') numValue = 11;
        else if (['J', 'Q', 'K'].includes(value)) numValue = 10;
        
        deck.push({ suit, value, numValue });
      });
    });
    return deck.sort(() => Math.random() - 0.5);
  };

  const calculateScore = (cards: Card[]): number => {
    let score = 0;
    let aces = 0;
    
    cards.forEach(card => {
      if (card.value === 'A') {
        aces++;
        score += 11;
      } else {
        score += card.numValue;
      }
    });
    
    while (score > 21 && aces > 0) {
      score -= 10;
      aces--;
    }
    
    return score;
  };

  const deal = () => {
    if (userCoins < bet) {
      setMessage('Not enough coins!');
      return;
    }

    const deck = createDeck();
    const newPlayerCards = [deck[0], deck[2]];
    const newDealerCards = [deck[1], deck[3]];
    
    setPlayerCards(newPlayerCards);
    setDealerCards(newDealerCards);
    setPlayerScore(calculateScore(newPlayerCards));
    setDealerScore(calculateScore([newDealerCards[0]])); // Only show first dealer card
    setShowDealerCard(false);
    setGameState('playing');
    setIsPlaying(true);
    setUserCoins(userCoins - bet);
    setMessage('Hit or Stand?');
  };

  const hit = () => {
    const deck = createDeck();
    const newCard = deck[0];
    const newPlayerCards = [...playerCards, newCard];
    const newScore = calculateScore(newPlayerCards);
    
    setPlayerCards(newPlayerCards);
    setPlayerScore(newScore);
    
    if (newScore > 21) {
      setMessage('Bust! You lose!');
      setGameState('finished');
      setIsPlaying(false);
    } else if (newScore === 21) {
      stand();
    }
  };

  const stand = () => {
    setShowDealerCard(true);
    setGameState('dealer');
    
    let currentDealerCards = [...dealerCards];
    let currentDealerScore = calculateScore(currentDealerCards);
    setDealerScore(currentDealerScore);
    
    const dealerPlay = () => {
      if (currentDealerScore < 17) {
        const deck = createDeck();
        const newCard = deck[0];
        currentDealerCards = [...currentDealerCards, newCard];
        currentDealerScore = calculateScore(currentDealerCards);
        setDealerCards([...currentDealerCards]);
        setDealerScore(currentDealerScore);
        
        setTimeout(dealerPlay, 1000);
      } else {
        
        if (currentDealerScore > 21) {
          setMessage('Dealer busts! You win!');
          setUserCoins(prev => prev + bet * 2);
        } else if (currentDealerScore > playerScore) {
          setMessage('Dealer wins!');
        } else if (playerScore > currentDealerScore) {
          setMessage('You win!');
          setUserCoins(prev => prev + bet * 2);
        } else {
          setMessage('Push! Tie game!');
          setUserCoins(prev => prev + bet);
        }
        
        setGameState('finished');
        setIsPlaying(false);
      }
    };
    
    setTimeout(dealerPlay, 1000);
  };

  const newGame = () => {
    setPlayerCards([]);
    setDealerCards([]);
    setPlayerScore(0);
    setDealerScore(0);
    setGameState('betting');
    setShowDealerCard(false);
    setMessage('Place your bet and click Deal!');
  };

  const renderCard = (card: Card, hidden = false) => (
    <div className="w-16 h-24 bg-white rounded-lg border-2 border-gray-300 flex flex-col items-center justify-center text-black font-bold shadow-lg">
      {hidden ? (
        <div className="text-blue-600 text-2xl">🂠</div>
      ) : (
        <>
          <div className={`text-lg ${card.suit === '♥️' || card.suit === '♦️' ? 'text-red-500' : 'text-black'}`}>
            {card.value}
          </div>
          <div className={`text-xl ${card.suit === '♥️' || card.suit === '♦️' ? 'text-red-500' : 'text-black'}`}>
            {card.suit}
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-4">Blackjack</h3>
        <p className="text-gray-300 mb-4">{message}</p>
      </div>

     
      <div className="text-center">
        <h4 className="text-white font-semibold mb-2">
          Dealer {showDealerCard ? `(${calculateScore(dealerCards)})` : `(${dealerScore})`}
        </h4>
        <div className="flex justify-center space-x-2 mb-4">
          {dealerCards.map((card, index) => (
            <div key={index}>
              {renderCard(card, index === 1 && !showDealerCard)}
            </div>
          ))}
        </div>
      </div>

      
      <div className="text-center">
        <h4 className="text-white font-semibold mb-2">You ({playerScore})</h4>
        <div className="flex justify-center space-x-2 mb-6">
          {playerCards.map((card, index) => (
            <div key={index}>
              {renderCard(card)}
            </div>
          ))}
        </div>
      </div>

    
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

        {gameState === 'playing' && (
          <>
            <button
              onClick={hit}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-colors"
            >
              Hit
            </button>
            <button
              onClick={stand}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold transition-colors"
            >
              Stand
            </button>
          </>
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

      {/* Rules */}
      <div className="bg-gray-800/50 rounded-lg p-4 text-sm text-gray-300">
        <h5 className="text-white font-semibold mb-2">Rules:</h5>
        <ul className="space-y-1">
          <li>• Get as close to 21 as possible without going over</li>
          <li>• Aces count as 1 or 11, face cards count as 10</li>
          <li>• Dealer must hit on 16 and stand on 17</li>
          <li>• Blackjack pays 2:1</li>
        </ul>
      </div>
    </div>
  );
};

export default BlackjackGame;