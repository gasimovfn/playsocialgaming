import React from 'react';
import { X, FileText, Calendar } from 'lucide-react';

interface TermsOfServiceProps {
  onClose: () => void;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-black/90 backdrop-blur-lg rounded-2xl border border-white/20 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-white/20 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <FileText className="w-6 h-6 mr-3 text-blue-400" />
            Terms of Service
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-gray-300">
          <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4 flex items-center">
            <Calendar className="w-5 h-5 text-blue-400 mr-3" />
            <div>
              <p className="text-blue-300 font-semibold">Last Updated: January 15, 2025</p>
              <p className="text-blue-200 text-sm">Version 1.0</p>
            </div>
          </div>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">1. Acceptance of Terms</h3>
            <p className="mb-4">
              By accessing and using PlayCasino ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. 
              If you do not agree to abide by the above, please do not use this service.
            </p>
            <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
              <p className="text-red-300 font-semibold">Age Requirement:</p>
              <p className="text-red-200">You must be at least 21 years old to use this service. By using PlayCasino, you represent and warrant that you are at least 21 years of age.</p>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">2. Service Description</h3>
            <p className="mb-4">
              PlayCasino is a social casino gaming platform that provides entertainment through casino-style games using virtual currency only.
            </p>
            <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4">
              <p className="text-yellow-300 font-semibold">Important Notice:</p>
              <ul className="text-yellow-200 text-sm space-y-1 mt-2">
                <li>• No real money gambling is offered</li>
                <li>• Virtual currency has no real-world value</li>
                <li>• Virtual currency cannot be redeemed for real money or prizes</li>
                <li>• All games are for entertainment purposes only</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">3. User Accounts</h3>
            <p className="mb-4">
              To access certain features of the Service, you may be required to create an account. You are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Maintaining the confidentiality of your account information</li>
              <li>All activities that occur under your account</li>
              <li>Providing accurate and complete information</li>
              <li>Notifying us immediately of any unauthorized use</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">4. Virtual Currency</h3>
            <p className="mb-4">
              PlayCasino uses virtual currency for gameplay. This virtual currency:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Has no real-world monetary value</li>
              <li>Cannot be redeemed for real money</li>
              <li>Cannot be transferred to other users</li>
              <li>Is provided for entertainment purposes only</li>
              <li>May be purchased through in-app purchases</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">5. In-App Purchases</h3>
            <div className="bg-orange-900/20 border border-orange-500/50 rounded-lg p-4 mb-4">
              <p className="text-orange-300 font-semibold">Purchase Policy:</p>
              <p className="text-orange-200">All purchases of virtual currency are final and non-refundable. Virtual currency purchased has no real-world value.</p>
            </div>
            <p>When making in-app purchases, you agree that:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>All sales are final</li>
              <li>Virtual currency has no cash value</li>
              <li>Purchases are for entertainment only</li>
              <li>We may modify pricing at any time</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">6. Prohibited Conduct</h3>
            <p className="mb-4">You agree not to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Use the service for any illegal purpose</li>
              <li>Attempt to gain unauthorized access to the service</li>
              <li>Interfere with or disrupt the service</li>
              <li>Create multiple accounts to circumvent restrictions</li>
              <li>Use automated systems or bots</li>
              <li>Harass or abuse other users</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">7. Intellectual Property</h3>
            <p className="mb-4">
              All content, features, and functionality of PlayCasino are owned by us and are protected by copyright, trademark, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">8. Termination</h3>
            <p className="mb-4">
              We may terminate or suspend your account and access to the service at our sole discretion, without prior notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">9. Disclaimer of Warranties</h3>
            <p className="mb-4">
              The service is provided "as is" without warranties of any kind. We disclaim all warranties, express or implied, including but not limited to implied warranties of merchantability and fitness for a particular purpose.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">10. Limitation of Liability</h3>
            <p className="mb-4">
              In no event shall PlayCasino be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of the service.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">11. Changes to Terms</h3>
            <p className="mb-4">
              We reserve the right to modify these terms at any time. We will notify users of any material changes by posting the new terms on this page.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">12. Contact Information</h3>
            <div className="bg-gray-800/50 border border-gray-600/50 rounded-lg p-4">
              <p className="text-gray-300">For questions about these Terms of Service, contact us at:</p>
              <ul className="text-gray-300 mt-2 space-y-1">
                <li>Email: legal@playcasino.com</li>
                <li>Phone: 1-800-SOCIAL-CASINO</li>
                <li>Address: Social Gaming Division, 123 Entertainment Blvd, Las Vegas, NV 89101</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;