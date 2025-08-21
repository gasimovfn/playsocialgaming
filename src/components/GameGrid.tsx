import React from 'react';
import GameCard from './GameCard';
import { Zap, Spade, Crown, Circle } from 'lucide-react';

const games = [
  {
    id: 1,
    name: 'Lightning Slots',
    category: 'Slots',
    icon: Zap,
    image: 'https://images.pexels.com/photos/4553618/pexels-photo-4553618.jpeg?auto=compress&cs=tinysrgb&w=400',
    players: 1250,
    description: 'High-energy slot machine with exciting bonus rounds',
    type: 'slots'
  },
  {
    id: 2,
    name: 'Royal Blackjack',
    category: 'Cards',
    icon: Spade,
    image: 'https://images.pexels.com/photos/4553618/pexels-photo-4553618.jpeg?auto=compress&cs=tinysrgb&w=400',
    players: 890,
    description: 'Classic blackjack with royal theme and tournaments',
    type: 'blackjack'
  },
  {
    id: 3,
    name: 'Crown Poker',
    category: 'Poker',
    icon: Crown,
    image: 'https://images.pexels.com/photos/4553618/pexels-photo-4553618.jpeg?auto=compress&cs=tinysrgb&w=400',
    players: 650,
    description: 'Texas Hold\'em poker with virtual tournaments',
    type: 'poker'
  },
  {
    id: 4,
    name: 'Diamond Roulette',
    category: 'Roulette',
    icon: Circle,
    image: 'https://images.pexels.com/photos/4553618/pexels-photo-4553618.jpeg?auto=compress&cs=tinysrgb&w=400',
    players: 420,
    description: 'Elegant roulette with multiple betting options',
    type: 'roulette'
  },
  {
    id: 5,
    name: 'Golden Slots',
    category: 'Slots',
    icon: Zap,
    image: 'https://images.pexels.com/photos/4553618/pexels-photo-4553618.jpeg?auto=compress&cs=tinysrgb&w=400',
    players: 980,
    description: 'Progressive jackpot slots with golden theme',
    type: 'slots'
  },
  {
    id: 6,
    name: 'Royal Baccarat',
    category: 'Cards',
    icon: Spade,
    image: 'https://images.pexels.com/photos/4553618/pexels-photo-4553618.jpeg?auto=compress&cs=tinysrgb&w=400',
    players: 340,
    description: 'Sophisticated baccarat with live-style gameplay',
    type: 'baccarat'
  }
];

interface GameGridProps {
  onGameSelect: (game: any) => void;
}

const GameGrid: React.FC<GameGridProps> = ({ onGameSelect }) => {
  return (
    <section id="games" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Choose Your Game
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          All games use virtual currency only. No real money gambling is offered.
        </p>
      </div>

      <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4 max-w-4xl mx-auto">
        <h3 className="text-yellow-300 font-semibold mb-2 flex items-center">
          <Circle className="w-4 h-4 mr-2" />
          In-App Purchase Disclosure
        </h3>
        <p className="text-yellow-200 text-sm">
          This game offers optional virtual currency packages for purchase with real money. 
          Virtual currency purchased has no real-world value and cannot be redeemed for real money or prizes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <GameCard key={game.id} game={game} onPlay={() => onGameSelect(game)} />
        ))}
      </div>
    </section>
  );
};

export default GameGrid;