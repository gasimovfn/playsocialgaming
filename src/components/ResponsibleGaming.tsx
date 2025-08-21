import React from 'react';
import { X, Heart, Clock, Shield, AlertTriangle, Phone } from 'lucide-react';

interface ResponsibleGamingProps {
  onClose: () => void;
}

const ResponsibleGaming: React.FC<ResponsibleGamingProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-black/90 backdrop-blur-lg rounded-2xl border border-white/20 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-white/20 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Heart className="w-6 h-6 mr-3 text-purple-400" />
            Responsible Gaming
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-gray-300">
          <div className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-4">
            <p className="text-purple-300 font-semibold">Our Commitment</p>
            <p className="text-purple-200 text-sm mt-2">
              PlayCasino is committed to promoting responsible gaming and providing a safe, entertaining environment for all users.
            </p>
          </div>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-green-400" />
              1. Entertainment Only
            </h3>
            <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-4 mb-4">
              <p className="text-green-300 font-semibold">Social Casino Gaming</p>
              <p className="text-green-200 text-sm mt-2">
                Remember that PlayCasino offers social casino games for entertainment purposes only. 
                No real money gambling is involved, and virtual currency has no real-world value.
              </p>
            </div>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>All games use virtual currency only</li>
              <li>No real money can be won or lost</li>
              <li>Virtual currency cannot be redeemed for real money</li>
              <li>Games are designed for fun and social interaction</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-400" />
              2. Time Management
            </h3>
            <p className="mb-4">Healthy gaming involves managing your time effectively:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
                <h4 className="text-blue-300 font-semibold mb-2">Set Time Limits</h4>
                <ul className="text-blue-200 text-sm space-y-1">
                  <li>• Decide how long to play before starting</li>
                  <li>• Use device timers or alarms</li>
                  <li>• Take regular breaks every 30-60 minutes</li>
                  <li>• Don't play when tired or stressed</li>
                </ul>
              </div>
              <div className="bg-indigo-900/20 border border-indigo-500/50 rounded-lg p-4">
                <h4 className="text-indigo-300 font-semibold mb-2">Balance Activities</h4>
                <ul className="text-indigo-200 text-sm space-y-1">
                  <li>• Maintain other hobbies and interests</li>
                  <li>• Spend time with family and friends</li>
                  <li>• Engage in physical activities</li>
                  <li>• Pursue educational or career goals</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">3. Spending Controls</h3>
            <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4 mb-4">
              <p className="text-yellow-300 font-semibold">In-App Purchase Guidelines</p>
              <p className="text-yellow-200 text-sm mt-2">
                While our virtual currency has no real-world value, we encourage responsible spending on in-app purchases.
              </p>
            </div>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Set a monthly budget for in-app purchases</li>
              <li>Only spend money you can afford to lose</li>
              <li>Remember that virtual currency cannot be converted back to real money</li>
              <li>Consider purchases as entertainment expenses, like movie tickets</li>
              <li>Use parental controls if needed</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-orange-400" />
              4. Warning Signs
            </h3>
            <p className="mb-4">Be aware of these potential warning signs of problematic gaming:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-orange-900/20 border border-orange-500/50 rounded-lg p-4">
                <h4 className="text-orange-300 font-semibold mb-2">Behavioral Signs</h4>
                <ul className="text-orange-200 text-sm space-y-1">
                  <li>• Playing for longer than intended</li>
                  <li>• Neglecting responsibilities</li>
                  <li>• Lying about time spent gaming</li>
                  <li>• Feeling anxious when not playing</li>
                  <li>• Gaming to escape problems</li>
                </ul>
              </div>
              <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
                <h4 className="text-red-300 font-semibold mb-2">Financial Signs</h4>
                <ul className="text-red-200 text-sm space-y-1">
                  <li>• Spending more than budgeted</li>
                  <li>• Hiding purchases from others</li>
                  <li>• Using credit for gaming purchases</li>
                  <li>• Feeling regret after spending</li>
                  <li>• Chasing losses with more spending</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">5. Self-Help Tools</h3>
            <p className="mb-4">PlayCasino provides several tools to help you maintain control:</p>
            <div className="space-y-4">
              <div className="bg-gray-800/50 border border-gray-600/50 rounded-lg p-4">
                <h4 className="text-gray-300 font-semibold mb-2">Available Controls</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Daily time limits and reminders</li>
                  <li>• Spending limits for in-app purchases</li>
                  <li>• Cool-off periods (24 hours to 30 days)</li>
                  <li>• Self-exclusion options</li>
                  <li>• Reality check notifications</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">6. Parental Controls</h3>
            <p className="mb-4">For parents and guardians:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Monitor your child's gaming activities</li>
              <li>Set up device-level parental controls</li>
              <li>Discuss responsible gaming habits</li>
              <li>Be aware of in-app purchase settings</li>
              <li>Ensure age verification is properly implemented</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Phone className="w-5 h-5 mr-2 text-green-400" />
              7. Support Resources
            </h3>
            <div className="space-y-4">
              <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-4">
                <h4 className="text-green-300 font-semibold mb-2">Problem Gaming Support</h4>
                <p className="text-green-200 text-sm mb-3">
                  If you or someone you know needs help with gaming-related issues:
                </p>
                <ul className="text-green-200 text-sm space-y-1">
                  <li>• National Problem Gambling Helpline: 1-800-522-4700</li>
                  <li>• Gamblers Anonymous: www.gamblersanonymous.org</li>
                  <li>• National Council on Problem Gambling: www.ncpgambling.org</li>
                  <li>• Crisis Text Line: Text HOME to 741741</li>
                </ul>
              </div>

              <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
                <h4 className="text-blue-300 font-semibold mb-2">PlayCasino Support</h4>
                <p className="text-blue-200 text-sm mb-3">
                  Contact our support team for assistance with responsible gaming tools:
                </p>
                <ul className="text-blue-200 text-sm space-y-1">
                  <li>• Email: support@playcasino.com</li>
                  <li>• Phone: 1-800-SOCIAL-CASINO</li>
                  <li>• Live Chat: Available 24/7 in the app</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">8. Our Commitment to You</h3>
            <div className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-4">
              <p className="text-purple-200">
                PlayCasino is committed to providing a safe and responsible gaming environment. We continuously work to:
              </p>
              <ul className="text-purple-200 text-sm mt-3 space-y-1">
                <li>• Improve our responsible gaming tools</li>
                <li>• Educate users about healthy gaming habits</li>
                <li>• Collaborate with problem gambling organizations</li>
                <li>• Maintain strict age verification processes</li>
                <li>• Provide clear information about our games</li>
              </ul>
            </div>
          </section>

          <div className="bg-gray-900/50 border border-gray-700/50 rounded-lg p-4 mt-8">
            <p className="text-gray-300 text-center">
              <strong>Remember:</strong> Gaming should always be fun and entertaining. 
              If it stops being enjoyable, it's time to take a break.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsibleGaming;