import React, { useState } from 'react';
import { Play, RotateCcw, Crown } from 'lucide-react';

interface BaccaratGameProps {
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

const BaccaratGame: React.FC<BaccaratGameProps> = ({ 
  bet, 
  setBet, 
  userCoins, 
  setUserCoins, 
  isPlaying, 
  setIsPlaying 
}) => {
  const [playerCards, setPlayerCards] = useState<Card[]>([]);
  const [bankerCards, setBankerCards] = useState<Card[]>([]);
  const [selectedBet, setSelectedBet] = useState<'player' | 'banker' | 'tie' | null>(null);
  const [gameState, setGameState] = useState<'betting' | 'dealing' | 'finished'>('betting');
  const [message, setMessage] = useState('Place your bet on Player, Banker, or Tie!');
  const [playerScore, setPlayerScore] = useState(0);
  const [bankerScore, setBankerScore] = useState(0);
  const [result, setResult] = useState('');

  const suits = ['♠️', '♥️', '♦️', '♣️'];
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

  const createDeck = (): Card[] => {
    const deck: Card[] = [];
    suits.forEach(suit => {
      values.forEach(value => {
        let numValue = parseInt(value);
        if (value === 'A') numValue = 1;
        else if (['J', 'Q', 'K'].includes(value)) numValue = 0;
        else if (value === '10') numValue = 0;
        
        deck.push({ suit, value, numValue });
      });
    });
    return deck.sort(() => Math.random() - 0.5);
  };

  const calculateScore = (cards: Card[]): number => {
    const total = cards.reduce((sum, card) => sum + card.numValue, 0);
    return total % 10;
  };

  const placeBet = (betType: 'player' | 'banker' | 'tie') => {
    if (userCoins < bet) {
      setMessage('Not enough coins!');
      return;
    }

    setSelectedBet(betType);
    setUserCoins(userCoins - bet);
    setMessage(`Bet placed on ${betType.charAt(0).toUpperCase() + betType.slice(1)}! Click Deal to start.`);
  };

  const deal = () => {
    if (!selectedBet) {
      setMessage('Please place a bet first!');
      return;
    }

    setGameState('dealing');
    setIsPlaying(true);
    setMessage('Dealing cards...');

    const deck = createDeck();
    
    // Initial deal: 2 cards each
    const initialPlayerCards = [deck[0], deck[2]];
    const initialBankerCards = [deck[1], deck[3]];
    
    setPlayerCards(initialPlayerCards);
    setBankerCards(initialBankerCards);
    
    const playerInitialScore = calculateScore(initialPlayerCards);
    const bankerInitialScore = calculateScore(initialBankerCards);
    
    setPlayerScore(playerInitialScore);
    setBankerScore(bankerInitialScore);

    // Check for natural win (8 or 9)
    if (playerInitialScore >= 8 || bankerInitialScore >= 8) {
      setTimeout(() => finishGame(initialPlayerCards, initialBankerCards), 1500);
      return;
    }

    // Third card rules
    setTimeout(() => {
      let finalPlayerCards = [...initialPlayerCards];
      let finalBankerCards = [...initialBankerCards];
      let deckIndex = 4;

      // Player third card rule
      if (playerInitialScore <= 5) {
        finalPlayerCards.push(deck[deckIndex++]);
      }

      const playerFinalScore = calculateScore(finalPlayerCards);
      const playerThirdCard = finalPlayerCards.length > 2 ? finalPlayerCards[2].numValue : null;

      // Banker third card rules
      if (finalPlayerCards.length === 2) {
        // Player didn't draw
        if (bankerInitialScore <= 5) {
          finalBankerCards.push(deck[deckIndex++]);
        }
      } else {
        // Player drew a third card
        if (bankerInitialScore <= 2) {
          finalBankerCards.push(deck[deckIndex++]);
        } else if (bankerInitialScore === 3 && playerThirdCard !== 8) {
          finalBankerCards.push(deck[deckIndex++]);
        } else if (bankerInitialScore === 4 && playerThirdCard !== null && [2, 3, 4, 5, 6, 7].includes(playerThirdCard)) {
          finalBankerCards.push(deck[deckIndex++]);
        } else if (bankerInitialScore === 5 && playerThirdCard !== null && [4, 5, 6, 7].includes(playerThirdCard)) {
          finalBankerCards.push(deck[deckIndex++]);
        } else if (bankerInitialScore === 6 && playerThirdCard !== null && [6, 7].includes(playerThirdCard)) {
          finalBankerCards.push(deck[deckIndex++]);
        }
      }

      setPlayerCards(finalPlayerCards);
      setBankerCards(finalBankerCards);
      
      setTimeout(() => finishGame(finalPlayerCards, finalBankerCards), 1000);
    }, 1500);
  };

  const finishGame = (finalPlayerCards: Card[], finalBankerCards: Card[]) => {
    const finalPlayerScore = calculateScore(finalPlayerCards);
    const finalBankerScore = calculateScore(finalBankerCards);
    
    setPlayerScore(finalPlayerScore);
    setBankerScore(finalBankerScore);
    
    let winner: 'player' | 'banker' | 'tie';
    if (finalPlayerScore > finalBankerScore) {
      winner = 'player';
    } else if (finalBankerScore > finalPlayerScore) {
      winner = 'banker';
    } else {
      winner = 'tie';
    }

    setResult(winner);
    
    let winAmount = 0;
    if (selectedBet === winner) {
      if (winner === 'player') {
        winAmount = bet * 2; // 1:1 payout
      } else if (winner === 'banker') {
        winAmount = Math.floor(bet * 1.95); // 1:1 minus 5% commission
      } else if (winner === 'tie') {
        winAmount = bet * 9; // 8:1 payout
      }
      
      setUserCoins(prev => prev + winAmount);
      setMessage(`🎉 ${winner.charAt(0).toUpperCase() + winner.slice(1)} wins! You won ${winAmount} coins!`);
    } else {
      setMessage(`${winner.charAt(0).toUpperCase() + winner.slice(1)} wins. Better luck next time!`);
    }
    
    setGameState('finished');
    setIsPlaying(false);
  };

  const newGame = () => {
    setPlayerCards([]);
    setBankerCards([]);
    setSelectedBet(null);
    setGameState('betting');
    setMessage('Place your bet on Player, Banker, or Tie!');
    setPlayerScore(0);
    setBankerScore(0);
    setResult('');
  };

  const renderCard = (card: Card) => (
    <div className="w-16 h-24 bg-white rounded-lg border-2 border-gray-300 flex flex-col items-center justify-center text-black font-bold shadow-lg">
      <div className={`text-lg ${card.suit === '♥️' || card.suit === '♦️' ? 'text-red-500' : 'text-black'}`}>
        {card.value}
      </div>
      <div className={`text-xl ${card.suit === '♥️' || card.suit === '♦️' ? 'text-red-500' : 'text-black'}`}>
        {card.suit}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center">
          <Crown className="w-8 h-8 mr-2 text-yellow-400" />
          Baccarat
        </h3>
        <p className="text-gray-300 mb-4">{message}</p>
      </div>

      {/* Betting Options */}
      {gameState === 'betting' && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <button
            onClick={() => placeBet('player')}
            disabled={userCoins < bet}
            className={`p-4 rounded-lg font-bold transition-all ${
              selectedBet === 'player'
                ? 'bg-blue-600 text-white'
                : userCoins < bet
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-blue-900/20 border border-blue-500/50 text-blue-300 hover:bg-blue-900/30'
            }`}
          >
            <div className="text-lg">Player</div>
            <div className="text-sm">Pays 1:1</div>
          </button>
          
          <button
            onClick={() => placeBet('banker')}
            disabled={userCoins < bet}
            className={`p-4 rounded-lg font-bold transition-all ${
              selectedBet === 'banker'
                ? 'bg-red-600 text-white'
                : userCoins < bet
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-red-900/20 border border-red-500/50 text-red-300 hover:bg-red-900/30'
            }`}
          >
            <div className="text-lg">Banker</div>
            <div className="text-sm">Pays 0.95:1</div>
          </button>
          
          <button
            onClick={() => placeBet('tie')}
            disabled={userCoins < bet}
            className={`p-4 rounded-lg font-bold transition-all ${
              selectedBet === 'tie'
                ? 'bg-green-600 text-white'
                : userCoins < bet
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-green-900/20 border border-green-500/50 text-green-300 hover:bg-green-900/30'
            }`}
          >
            <div className="text-lg">Tie</div>
            <div className="text-sm">Pays 8:1</div>
          </button>
        </div>
      )}

      {/* Game Table */}
      <div className="grid grid-cols-2 gap-8">
        {/* Player Side */}
        <div className="text-center">
          <h4 className="text-white font-semibold mb-2">Player ({playerScore})</h4>
          <div className="flex justify-center space-x-2 mb-4 min-h-[6rem]">
            {playerCards.map((card, index) => (
              <div key={index}>
                {renderCard(card)}
              </div>
            ))}
          </div>
        </div>

        {/* Banker Side */}
        <div className="text-center">
          <h4 className="text-white font-semibold mb-2">Banker ({bankerScore})</h4>
          <div className="flex justify-center space-x-2 mb-4 min-h-[6rem]">
            {bankerCards.map((card, index) => (
              <div key={index}>
                {renderCard(card)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="text-center">
          <div className={`inline-block px-6 py-3 rounded-lg font-bold text-lg ${
            result === 'player' ? 'bg-blue-600' :
            result === 'banker' ? 'bg-red-600' : 'bg-green-600'
          } text-white`}>
            {result.charAt(0).toUpperCase() + result.slice(1)} Wins!
          </div>
        </div>
      )}

      {/* Game Controls */}
      <div className="flex justify-center space-x-4">
        {gameState === 'betting' && selectedBet && (
          <button
            onClick={deal}
            className="px-6 py-3 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-full font-bold hover:from-green-500 hover:to-green-700 transition-all flex items-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>Deal ({bet} coins)</span>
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

      {/* Rules */}
      <div className="bg-gray-800/50 rounded-lg p-4 text-sm text-gray-300">
        <h5 className="text-white font-semibold mb-2">Rules:</h5>
        <ul className="space-y-1">
          <li>• Cards 2-9 are worth face value, 10/J/Q/K are worth 0, Ace is worth 1</li>
          <li>• Hand values are calculated modulo 10 (e.g., 15 becomes 5)</li>
          <li>• Natural win: 8 or 9 on first two cards</li>
          <li>• Player draws on 0-5, stands on 6-7</li>
          <li>• Banker drawing rules depend on player's third card</li>
        </ul>
      </div>
    </div>
  );
};

export default BaccaratGame;