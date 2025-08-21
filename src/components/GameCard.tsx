import React from 'react';
import { Play, Users } from 'lucide-react';

interface Game {
  id: number;
  name: string;
  category: string;
  icon: React.ComponentType<any>;
  image: string;
  players: number;
  description: string;
}

interface GameCardProps {
  game: Game;
  onPlay: () => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onPlay }) => {
  const Icon = game.icon;

  return (
    <div className="group relative bg-black/20 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden hover:border-yellow-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20">
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-blue-600/30" />
        <div className="absolute top-4 right-4 z-20">
          <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-xs text-white font-medium">{game.category}</span>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 z-20 flex items-center space-x-2">
          <div className="bg-yellow-500/20 p-2 rounded-full">
            <Icon className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="flex items-center space-x-1 text-white/80">
            <Users className="w-4 h-4" />
            <span className="text-sm">{game.players.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
          {game.name}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {game.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Virtual currency only
          </div>
          <button 
            onClick={onPlay}
            className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-2 rounded-full font-semibold hover:from-yellow-500 hover:to-yellow-700 transition-all duration-200 flex items-center space-x-2 group-hover:shadow-lg group-hover:shadow-yellow-500/25"
          >
            <Play className="w-4 h-4" />
            <span>Play</span>
          </button>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
    </div>
  );
};

export default GameCard;