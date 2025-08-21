import React from 'react';
import { X, Shield, Eye, Lock, Database } from 'lucide-react';

interface PrivacyPolicyProps {
  onClose: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-black/90 backdrop-blur-lg rounded-2xl border border-white/20 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-white/20 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Shield className="w-6 h-6 mr-3 text-green-400" />
            Privacy Policy
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-gray-300">
          <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-4">
            <p className="text-green-300 font-semibold">Last Updated: January 15, 2025</p>
            <p className="text-green-200 text-sm mt-1">
              This Privacy Policy describes how PlayCasino collects, uses, and protects your personal information.
            </p>
          </div>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Eye className="w-5 h-5 mr-2 text-blue-400" />
              1. Information We Collect
            </h3>
            
            <div className="space-y-4">
              <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
                <h4 className="text-blue-300 font-semibold mb-2">Personal Information</h4>
                <ul className="text-blue-200 text-sm space-y-1">
                  <li>• Email address (for account creation)</li>
                  <li>• Date of birth (for age verification)</li>
                  <li>• Username and profile information</li>
                  <li>• Payment information (for in-app purchases)</li>
                </ul>
              </div>

              <div className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-4">
                <h4 className="text-purple-300 font-semibold mb-2">Usage Information</h4>
                <ul className="text-purple-200 text-sm space-y-1">
                  <li>• Game play data and statistics</li>
                  <li>• Device information and IP address</li>
                  <li>• Browser type and operating system</li>
                  <li>• Time and date of access</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Database className="w-5 h-5 mr-2 text-yellow-400" />
              2. How We Use Your Information
            </h3>
            <p className="mb-4">We use your information to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide and maintain our gaming services</li>
              <li>Verify your age and eligibility</li>
              <li>Process in-app purchases</li>
              <li>Improve our games and user experience</li>
              <li>Send important service notifications</li>
              <li>Prevent fraud and ensure security</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">3. Age Verification</h3>
            <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
              <p className="text-red-300 font-semibold">21+ Requirement</p>
              <p className="text-red-200 text-sm mt-2">
                We collect and verify age information to ensure compliance with legal requirements. 
                Users under 21 are not permitted to use our services.
              </p>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">4. Information Sharing</h3>
            <p className="mb-4">We do not sell your personal information. We may share information with:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Service providers who assist in operating our platform</li>
              <li>Payment processors for in-app purchases</li>
              <li>Legal authorities when required by law</li>
              <li>Business partners for analytics (anonymized data only)</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Lock className="w-5 h-5 mr-2 text-green-400" />
              5. Data Security
            </h3>
            <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-4 mb-4">
              <p className="text-green-300 font-semibold">Security Measures</p>
              <p className="text-green-200 text-sm mt-2">
                We implement industry-standard security measures to protect your personal information.
              </p>
            </div>
            <p className="mb-4">Our security measures include:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Encryption of sensitive data</li>
              <li>Secure payment processing</li>
              <li>Regular security audits</li>
              <li>Access controls and monitoring</li>
              <li>Secure data storage practices</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">6. Cookies and Tracking</h3>
            <p className="mb-4">We use cookies and similar technologies to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Remember your preferences and settings</li>
              <li>Analyze site usage and performance</li>
              <li>Provide personalized content</li>
              <li>Ensure security and prevent fraud</li>
            </ul>
            <p className="mt-4 text-sm text-gray-400">
              You can control cookie settings through your browser preferences.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">7. Your Rights</h3>
            <p className="mb-4">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Data portability (where applicable)</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">8. Data Retention</h3>
            <p className="mb-4">
              We retain your personal information for as long as necessary to provide our services and comply with legal obligations. 
              Account data is typically retained for 3 years after account closure.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">9. International Transfers</h3>
            <p className="mb-4">
              Your information may be transferred to and processed in countries other than your own. 
              We ensure appropriate safeguards are in place to protect your data during international transfers.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">10. Children's Privacy</h3>
            <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
              <p className="text-red-300 font-semibold">No Collection from Minors</p>
              <p className="text-red-200 text-sm mt-2">
                We do not knowingly collect personal information from individuals under 21. 
                If we become aware of such collection, we will delete the information immediately.
              </p>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">11. Changes to Privacy Policy</h3>
            <p className="mb-4">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-4">12. Contact Us</h3>
            <div className="bg-gray-800/50 border border-gray-600/50 rounded-lg p-4">
              <p className="text-gray-300 mb-2">For privacy-related questions or requests, contact us at:</p>
              <ul className="text-gray-300 space-y-1">
                <li>Email: privacy@playcasino.com</li>
                <li>Phone: 1-800-SOCIAL-CASINO</li>
                <li>Address: Privacy Officer, PlayCasino, 123 Entertainment Blvd, Las Vegas, NV 89101</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;