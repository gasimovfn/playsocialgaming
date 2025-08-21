import React from 'react';
import { Shield, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onShowTerms: () => void;
  onShowPrivacy: () => void;
  onShowResponsible: () => void;
}

const Footer: React.FC<FooterProps> = ({ onShowTerms, onShowPrivacy, onShowResponsible }) => {
  return (
    <footer className="bg-black/40 backdrop-blur-lg border-t border-white/10 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">PlayCasino</h3>
            <p className="text-gray-400 text-sm">
              Social casino gaming for entertainment purposes only. No real money gambling.
            </p>
            <div className="flex items-center space-x-2 text-sm text-yellow-400">
              <Shield className="w-4 h-4" />
              <span>21+ Only</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Games</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Slot Machines</li>
              <li>Blackjack</li>
              <li>Poker</li>
              <li>Roulette</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><button onClick={onShowTerms} className="hover:text-yellow-400 transition-colors">Terms of Service</button></li>
              <li><button onClick={onShowPrivacy} className="hover:text-yellow-400 transition-colors">Privacy Policy</button></li>
              <li><button onClick={onShowResponsible} className="hover:text-yellow-400 transition-colors">Responsible Gaming</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact</h4>
            <div className="space-y-2 text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>support@playcasino.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>1-800-SOCIAL</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Las Vegas, NV</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
              <p className="text-red-300 text-xs">
                <strong>IMPORTANT:</strong> This website offers social casino games for entertainment only. 
                No real money gambling is offered. Virtual currency has no real-world value and cannot be redeemed for real money or prizes. 
                You must be 21 years or older to access this site.
              </p>
            </div>
            
            <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4">
              <p className="text-yellow-300 text-xs">
                <strong>IN-APP PURCHASES:</strong> This game offers optional virtual currency packages for purchase. 
                Virtual currency purchased has no real-world value and is for entertainment purposes only.
              </p>
            </div>
          </div>

          <div className="text-center mt-6 pt-6 border-t border-white/10">
            <p className="text-gray-500 text-sm">
              © 2025 PlayCasino Social Gaming. All rights reserved. 
              Licensed social casino platform. Not affiliated with real-money gambling operations.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;