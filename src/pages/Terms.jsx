import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react'; // Add this
import { FileText, ArrowLeft, CheckCircle, XCircle, AlertTriangle, Mail, Lock, Shield, Database, Eye } from 'lucide-react';

export default function Terms() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center shadow-lg">
              <span className="text-white font-heading font-bold text-base sm:text-lg">L</span>
            </div>
            <span className="text-lg sm:text-xl font-heading font-bold text-gray-900">Lawzy</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/login" className="text-sm sm:text-base text-gray-700 hover:text-gray-900 font-medium transition-colors px-2 sm:px-0">
              Login
            </Link>
            <Link
              to="/signup"
              className="px-3 sm:px-5 py-1.5 sm:py-2 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] text-white rounded-lg text-sm sm:text-base font-semibold hover:shadow-lg transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-4 sm:mb-5"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-10"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center shadow-lg">
              <FileText size={32} className="sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
              Terms of Service
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-gray-100 space-y-8"
          >
            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                1. Acceptance of Terms
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  By accessing and using Lawzy, you accept and agree to be bound by these Terms of Service. 
                  If you do not agree to these terms, please do not use our service.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
                
                2. Service Description
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  Lawzy is a practice management software designed for solo lawyers and small law firms. 
                  Our service includes:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Client management and organization</li>
                  <li>Case tracking and management</li>
                  <li>Document storage and management</li>
                  <li>Reminder and deadline management</li>
                  <li>Email notifications</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                3. User Accounts
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>You are responsible for:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Maintaining the confidentiality of your account credentials</li>
                  <li>All activities that occur under your account</li>
                  <li>Providing accurate and complete information</li>
                  <li>Notifying us immediately of any unauthorized use</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
                4. Data Protection and Confidentiality
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border-2 border-blue-200 mb-4">
                  <p className="font-bold text-lg text-gray-900 mb-2">
                    Your Data is Completely Confidential
                  </p>
                  <p className="text-gray-800">
                    We are committed to protecting your sensitive legal data. Your client information, case details, 
                    and documents are treated with the highest level of confidentiality and security.
                  </p>
                </div>
                <p>We guarantee:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>No Data Sharing:</strong> We will NEVER share, sell, or disclose your data to third parties</li>
                  <li><strong>No Unauthorized Access:</strong> Only you can access your account and data</li>
                  <li><strong>Complete Privacy:</strong> Your data is encrypted and stored securely</li>
                  <li><strong>Attorney-Client Privilege:</strong> We respect and protect attorney-client privilege</li>
                  <li><strong>Compliance:</strong> We comply with applicable data protection and privacy laws</li>
                </ul>
                <p className="mt-4 font-semibold text-gray-900">
                  Your data remains 100% private and secure. We do not access, read, or analyze your legal documents or client information.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
                5. Acceptable Use
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>You agree NOT to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Use the service for any illegal or unauthorized purpose</li>
                  <li>Violate any laws in your jurisdiction</li>
                  <li>Transmit any viruses, malware, or harmful code</li>
                  <li>Attempt to gain unauthorized access to the service</li>
                  <li>Interfere with or disrupt the service</li>
                  <li>Use the service to store or transmit illegal content</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                6. Intellectual Property
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  The Lawzy service, including its design, features, and functionality, is owned by Lawzy 
                  and protected by intellectual property laws. You retain ownership of your data and content.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                7. Payment and Subscription
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  Currently, Lawzy is offered free of charge. In the future, we may introduce paid subscription plans. 
                  You will be notified in advance of any pricing changes.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
               
                8. Limitation of Liability
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  Lawzy is provided "as is" without warranties of any kind. We are not liable for:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Any loss or damage to your data</li>
                  <li>Service interruptions or downtime</li>
                  <li>Any indirect, incidental, or consequential damages</li>
                </ul>
                <p className="mt-4">
                  You are responsible for backing up your data and ensuring compliance with legal requirements.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                9. Termination
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  We reserve the right to suspend or terminate your account if you violate these Terms of Service. 
                  You may delete your account at any time through the Settings page.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                10. Changes to Terms
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  We may update these Terms of Service from time to time. Continued use of the service after 
                  changes constitutes acceptance of the new terms.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
               
                11. Contact Us
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <p className="font-semibold text-gray-900">Lawzy Support</p>
                  <p className="text-gray-600">Email: lawzy.team@gmail.com</p>
                  <p className="text-gray-600">Website: lawzy-frontend.vercel.app</p>
                </div>
              </div>
            </section>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

