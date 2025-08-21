import React, { useState } from 'react';
import { X, Settings as SettingsIcon, Volume2, VolumeX, Bell, BellOff, Eye, EyeOff, Clock, DollarSign, Shield } from 'lucide-react';

interface SettingsProps {
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ onClose }) => {
  const [settings, setSettings] = useState({
    soundEnabled: true,
    musicEnabled: true,
    notificationsEnabled: true,
    animationsEnabled: true,
    dailyTimeLimit: 120, // minutes
    spendingLimit: 50, // dollars per month
    autoPlay: false,
    fastSpin: false,
  });

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-black/90 backdrop-blur-lg rounded-2xl border border-white/20 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-white/20 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <SettingsIcon className="w-6 h-6 mr-3 text-gray-400" />
            Settings
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Audio Settings */}
          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Volume2 className="w-5 h-5 mr-2 text-blue-400" />
              Audio Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {settings.soundEnabled ? (
                    <Volume2 className="w-5 h-5 text-green-400" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-red-400" />
                  )}
                  <div>
                    <p className="text-white font-medium">Sound Effects</p>
                    <p className="text-gray-400 text-sm">Game sounds and audio feedback</p>
                  </div>
                </div>
                <button
                  onClick={() => updateSetting('soundEnabled', !settings.soundEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.soundEnabled ? 'bg-green-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {settings.musicEnabled ? (
                    <Volume2 className="w-5 h-5 text-green-400" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-red-400" />
                  )}
                  <div>
                    <p className="text-white font-medium">Background Music</p>
                    <p className="text-gray-400 text-sm">Ambient music during gameplay</p>
                  </div>
                </div>
                <button
                  onClick={() => updateSetting('musicEnabled', !settings.musicEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.musicEnabled ? 'bg-green-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.musicEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Notification Settings */}
          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Bell className="w-5 h-5 mr-2 text-yellow-400" />
              Notifications
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {settings.notificationsEnabled ? (
                    <Bell className="w-5 h-5 text-green-400" />
                  ) : (
                    <BellOff className="w-5 h-5 text-red-400" />
                  )}
                  <div>
                    <p className="text-white font-medium">Push Notifications</p>
                    <p className="text-gray-400 text-sm">Daily bonuses and game updates</p>
                  </div>
                </div>
                <button
                  onClick={() => updateSetting('notificationsEnabled', !settings.notificationsEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.notificationsEnabled ? 'bg-green-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Display Settings */}
          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Eye className="w-5 h-5 mr-2 text-purple-400" />
              Display Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {settings.animationsEnabled ? (
                    <Eye className="w-5 h-5 text-green-400" />
                  ) : (
                    <EyeOff className="w-5 h-5 text-red-400" />
                  )}
                  <div>
                    <p className="text-white font-medium">Animations</p>
                    <p className="text-gray-400 text-sm">Visual effects and transitions</p>
                  </div>
                </div>
                <button
                  onClick={() => updateSetting('animationsEnabled', !settings.animationsEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.animationsEnabled ? 'bg-green-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.animationsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Responsible Gaming */}
          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-green-400" />
              Responsible Gaming
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-900/20 border border-green-500/50 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <Clock className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="text-green-300 font-medium">Daily Time Limit</p>
                    <p className="text-green-200 text-sm">Set a daily playing time limit</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="30"
                    max="480"
                    step="30"
                    value={settings.dailyTimeLimit}
                    onChange={(e) => updateSetting('dailyTimeLimit', parseInt(e.target.value))}
                    className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-white font-medium w-20 text-right">
                    {Math.floor(settings.dailyTimeLimit / 60)}h {settings.dailyTimeLimit % 60}m
                  </span>
                </div>
              </div>

              <div className="p-4 bg-yellow-900/20 border border-yellow-500/50 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <DollarSign className="w-5 h-5 text-yellow-400" />
                  <div>
                    <p className="text-yellow-300 font-medium">Monthly Spending Limit</p>
                    <p className="text-yellow-200 text-sm">Limit for in-app purchases</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={settings.spendingLimit}
                    onChange={(e) => updateSetting('spendingLimit', parseInt(e.target.value))}
                    className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-white font-medium w-16 text-right">
                    ${settings.spendingLimit}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Gameplay Settings */}
          <section>
            <h3 className="text-xl font-bold text-white mb-4">Gameplay Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div>
                  <p className="text-white font-medium">Auto Play</p>
                  <p className="text-gray-400 text-sm">Automatically continue playing</p>
                </div>
                <button
                  onClick={() => updateSetting('autoPlay', !settings.autoPlay)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.autoPlay ? 'bg-green-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.autoPlay ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div>
                  <p className="text-white font-medium">Fast Spin</p>
                  <p className="text-gray-400 text-sm">Faster game animations</p>
                </div>
                <button
                  onClick={() => updateSetting('fastSpin', !settings.fastSpin)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.fastSpin ? 'bg-green-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.fastSpin ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Account Actions */}
          <section>
            <h3 className="text-xl font-bold text-white mb-4">Account</h3>
            <div className="space-y-3">
              <button className="w-full p-4 bg-blue-900/20 border border-blue-500/50 rounded-lg text-blue-300 hover:bg-blue-900/30 transition-colors">
                Reset Game Progress
              </button>
              <button className="w-full p-4 bg-orange-900/20 border border-orange-500/50 rounded-lg text-orange-300 hover:bg-orange-900/30 transition-colors">
                Export Game Data
              </button>
              <button className="w-full p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-300 hover:bg-red-900/30 transition-colors">
                Delete Account
              </button>
            </div>
          </section>

          <div className="bg-gray-900/50 border border-gray-700/50 rounded-lg p-4">
            <p className="text-gray-300 text-sm text-center">
              Settings are automatically saved. Changes take effect immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;