import React, { useState } from 'react';
import { X, User, Trophy, Calendar, Coins, Star, TrendingUp, Award } from 'lucide-react';

interface UserProfileProps {
  onClose: () => void;
  userCoins: number;
}

const UserProfile: React.FC<UserProfileProps> = ({ onClose, userCoins }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const userStats = {
    gamesPlayed: 1247,
    totalWins: 523,
    winRate: 42,
    favoriteGame: 'Lightning Slots',
    joinDate: 'January 2025',
    level: 15,
    experience: 8750,
    nextLevelExp: 10000,
    achievements: [
      { name: 'First Win', icon: Trophy, earned: true },
      { name: 'High Roller', icon: Coins, earned: true },
      { name: 'Lucky Streak', icon: Star, earned: false },
      { name: 'Social Player', icon: User, earned: true },
    ]
  };

  const recentActivity = [
    { game: 'Lightning Slots', result: 'Win', amount: 500, time: '2 hours ago' },
    { game: 'Royal Blackjack', result: 'Loss', amount: -200, time: '4 hours ago' },
    { game: 'Crown Poker', result: 'Win', amount: 750, time: '1 day ago' },
    { game: 'Diamond Roulette', result: 'Win', amount: 300, time: '1 day ago' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-black/90 backdrop-blur-lg rounded-2xl border border-white/20 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-white/20 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <User className="w-6 h-6 mr-3 text-blue-400" />
            User Profile
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-6 mb-6">
            <div className="flex items-center space-x-6">
              <div className="bg-gradient-to-r from-blue-400 to-purple-400 p-4 rounded-full">
                <User className="w-12 h-12 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">Player123</h3>
                <div className="flex items-center space-x-4 text-gray-300">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">Joined {userStats.joinDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm">Level {userStats.level}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-yellow-500/20 px-4 py-2 rounded-full flex items-center space-x-2 mb-2">
                  <Coins className="w-5 h-5 text-yellow-400" />
                  <span className="text-white font-bold">{userCoins.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-400">Virtual Currency</p>
              </div>
            </div>

            {/* Level Progress */}
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-300 mb-2">
                <span>Level {userStats.level}</span>
                <span>{userStats.experience}/{userStats.nextLevelExp} XP</span>
              </div>
              <div className="bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(userStats.experience / userStats.nextLevelExp) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-6 bg-gray-800/50 rounded-lg p-1">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'achievements', label: 'Achievements', icon: Award },
              { id: 'activity', label: 'Recent Activity', icon: Calendar },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-green-300 font-semibold">Games Played</h4>
                    <Trophy className="w-5 h-5 text-green-400" />
                  </div>
                  <p className="text-2xl font-bold text-white">{userStats.gamesPlayed.toLocaleString()}</p>
                </div>

                <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-blue-300 font-semibold">Total Wins</h4>
                    <Star className="w-5 h-5 text-blue-400" />
                  </div>
                  <p className="text-2xl font-bold text-white">{userStats.totalWins.toLocaleString()}</p>
                </div>

                <div className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-purple-300 font-semibold">Win Rate</h4>
                    <TrendingUp className="w-5 h-5 text-purple-400" />
                  </div>
                  <p className="text-2xl font-bold text-white">{userStats.winRate}%</p>
                </div>
              </div>

              <div className="bg-gray-800/50 border border-gray-600/50 rounded-lg p-6">
                <h4 className="text-white font-semibold mb-4">Favorite Game</h4>
                <div className="flex items-center space-x-4">
                  <div className="bg-yellow-500/20 p-3 rounded-full">
                    <Trophy className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-white">{userStats.favoriteGame}</p>
                    <p className="text-gray-400 text-sm">Most played game</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-4">
              <h4 className="text-white font-semibold mb-4">Your Achievements</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userStats.achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                    <div
                      key={index}
                      className={`border rounded-lg p-4 ${
                        achievement.earned
                          ? 'bg-yellow-900/20 border-yellow-500/50'
                          : 'bg-gray-800/50 border-gray-600/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${
                          achievement.earned ? 'bg-yellow-500/20' : 'bg-gray-700/50'
                        }`}>
                          <Icon className={`w-5 h-5 ${
                            achievement.earned ? 'text-yellow-400' : 'text-gray-500'
                          }`} />
                        </div>
                        <div>
                          <p className={`font-semibold ${
                            achievement.earned ? 'text-yellow-300' : 'text-gray-400'
                          }`}>
                            {achievement.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {achievement.earned ? 'Earned' : 'Not earned yet'}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-4">
              <h4 className="text-white font-semibold mb-4">Recent Activity</h4>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="bg-gray-800/50 border border-gray-600/50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${
                          activity.result === 'Win' ? 'bg-green-500/20' : 'bg-red-500/20'
                        }`}>
                          <Coins className={`w-4 h-4 ${
                            activity.result === 'Win' ? 'text-green-400' : 'text-red-400'
                          }`} />
                        </div>
                        <div>
                          <p className="text-white font-medium">{activity.game}</p>
                          <p className="text-xs text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          activity.result === 'Win' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {activity.amount > 0 ? '+' : ''}{activity.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-400">Virtual Coins</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;