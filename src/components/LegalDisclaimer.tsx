import React from 'react';
import { X, Shield, AlertTriangle, FileText } from 'lucide-react';

interface LegalDisclaimerProps {
  onClose: () => void;
  onShowTerms: () => void;
  onShowPrivacy: () => void;
  onShowResponsible: () => void;
}

const LegalDisclaimer: React.FC<LegalDisclaimerProps> = ({ onClose, onShowTerms, onShowPrivacy, onShowResponsible }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-black/90 backdrop-blur-lg rounded-2xl border border-white/20 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-white/20 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <FileText className="w-6 h-6 mr-3 text-yellow-400" />
            Legal Information & Disclaimers
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <button
              onClick={onShowTerms}
              className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4 hover:bg-blue-900/30 transition-colors"
            >
              <h3 className="text-blue-300 font-semibold mb-2">Terms of Service</h3>
              <p className="text-blue-200 text-sm">View our complete terms and conditions</p>
            </button>
            <button
              onClick={onShowPrivacy}
              className="bg-green-900/20 border border-green-500/50 rounded-lg p-4 hover:bg-green-900/30 transition-colors"
            >
              <h3 className="text-green-300 font-semibold mb-2">Privacy Policy</h3>
              <p className="text-green-200 text-sm">Learn how we protect your data</p>
            </button>
            <button
              onClick={onShowResponsible}
              className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-4 hover:bg-purple-900/30 transition-colors"
            >
              <h3 className="text-purple-300 font-semibold mb-2">Responsible Gaming</h3>
              <p className="text-purple-200 text-sm">Gaming responsibly and safely</p>
            </button>
          </div>

          <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle className="w-6 h-6 text-red-400 mr-3" />
              <h3 className="text-xl font-bold text-red-300">Age Restriction Notice</h3>
            </div>
            <div className="text-red-200 space-y-2">
              <p className="font-semibold">You must be 21 years or older to access and use this website.</p>
              <p>This social casino website is intended solely for users who have reached the legal gambling age in their jurisdiction. We do not knowingly collect personal information from or direct our services to individuals under 21 years of age.</p>
            </div>
          </div>

          <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <Shield className="w-6 h-6 text-blue-400 mr-3" />
              <h3 className="text-xl font-bold text-blue-300">No Real Money Gambling</h3>
            </div>
            <div className="text-blue-200 space-y-2">
              <p className="font-semibold">This website does not offer real money gambling or the opportunity to win real money or prizes.</p>
              <p>All games on this platform are social casino games that use virtual currency only. The virtual currency used in our games:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Has no real-world monetary value</li>
                <li>Cannot be redeemed for real money</li>
                <li>Cannot be exchanged for real-world prizes</li>
                <li>Is used solely for entertainment purposes</li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-yellow-300 mb-4">In-App Purchase Disclosure</h3>
            <div className="text-yellow-200 space-y-2">
              <p className="font-semibold">This game offers optional in-app purchases of virtual currency.</p>
              <p>Players may purchase virtual currency packages using real money. Please note:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Virtual currency purchased has no real-world value</li>
                <li>Virtual currency cannot be redeemed for real money</li>
                <li>Virtual currency cannot be transferred between players</li>
                <li>All purchases are final and non-refundable</li>
                <li>Virtual currency is for entertainment purposes only</li>
              </ul>
            </div>
          </div>

          <div className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-purple-300 mb-4">Entertainment Only</h3>
            <div className="text-purple-200 space-y-2">
              <p>This social casino platform is designed purely for entertainment purposes. We provide:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Social gaming experiences with virtual currency</li>
                <li>Interactive entertainment through casino-style games</li>
                <li>Social features to connect with other players</li>
                <li>Achievement systems and leaderboards</li>
              </ul>
              <p className="font-semibold mt-4">We do NOT provide:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Real money gambling opportunities</li>
                <li>Cash prizes or real-world rewards</li>
                <li>Professional gambling advice or strategies</li>
                <li>Any form of real money wagering</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-800/50 border border-gray-600/50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-300 mb-4">Licensing & Compliance</h3>
            <div className="text-gray-300 space-y-2">
              <p>PlayCasino operates as a social gaming platform and complies with all applicable local laws and regulations for social casino games in the jurisdictions where our services are available.</p>
              <p className="font-semibold">This platform:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Does not use logos, names, or marks associated with real-money gambling brands</li>
                <li>Operates independently from any real-money gambling operations</li>
                <li>Maintains strict age verification procedures</li>
                <li>Provides clear disclaimers about the nature of our games</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-700/50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">Contact & Support</h3>
            <div className="text-gray-300 space-y-2">
              <p>If you have questions about our legal compliance or need support:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Email: legal@playcasino.com</li>
                <li>Phone: 1-800-SOCIAL-CASINO</li>
                <li>Address: Social Gaming Division, 123 Entertainment Blvd, Las Vegas, NV 89101</li>
              </ul>
              <p className="text-sm mt-4 text-gray-400">
                Last updated: January 2025 | Version 1.0
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalDisclaimer;