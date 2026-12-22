import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react'; // Add this
import { Shield, ArrowLeft, Lock, Database, Eye, Mail } from 'lucide-react';

export default function Privacy() {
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
              <Shield size={32} className="sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
              Privacy Policy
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
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
               
                1. Information We Collect
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  When you use Lawzy, we collect the following information:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Account Information:</strong> Name, email address, phone number (optional)</li>
                  <li><strong>Client Data:</strong> Client names, contact information, case details, and notes that you enter</li>
                  <li><strong>Case Information:</strong> Case titles, descriptions, status, priorities, and deadlines</li>
                  <li><strong>Documents:</strong> Files you upload, including document templates</li>
                  <li><strong>Reminders:</strong> Reminder details, dates, and notification preferences</li>
                  <li><strong>Usage Data:</strong> How you interact with the service</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
               
                2. How We Use Your Information
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>We use your information to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide and maintain the Lawzy service</li>
                  <li>Send you email notifications for reminders and important updates</li>
                  <li>Process your requests and manage your account</li>
                  <li>Improve our service and develop new features</li>
                  <li>Ensure security and prevent fraud</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
                3. Data Storage and Security
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-5 border-2 border-green-200 mb-4">
                  <p className="font-bold text-lg text-gray-900 mb-2 flex items-center gap-2">
                    <Shield className="text-green-600" size={20} />
                    Your Data is 100% Safe and Private
                  </p>
                  <p className="text-gray-800 font-semibold">
                    We guarantee that your data will NEVER be shared, sold, or accessed by anyone outside your account. 
                    Your client information, case details, and documents remain completely confidential and secure.
                  </p>
                </div>
                
                <p>
                  Your data is stored securely using industry-leading cloud infrastructure providers with 
                  enterprise-grade security standards. We implement multiple layers of protection to ensure 
                  your information remains safe and confidential.
                </p>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mt-4">
                  <p className="font-semibold text-gray-900 mb-2">Security Measures:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>End-to-End Encryption:</strong> All data is encrypted both in transit (SSL/TLS) and at rest using AES-256 encryption</li>
                    <li><strong>Zero Data Sharing:</strong> We do NOT share, sell, or disclose your data to any third parties, advertisers, or marketing companies</li>
                    <li><strong>Strict Access Controls:</strong> Only you can access your data. Our team cannot view your client information, cases, or documents</li>
                    <li><strong>Authentication:</strong> Secure authentication protocols protect account access with Firebase Authentication</li>
                    <li><strong>Data Isolation:</strong> Each user's data is completely isolated and cannot be accessed by other users</li>
                    <li><strong>Regular Audits:</strong> We conduct regular security assessments and updates</li>
                    <li><strong>Backup Systems:</strong> Regular automated backups ensure data availability and recovery</li>
                    <li><strong>Firestore Security Rules:</strong> Strict database rules prevent unauthorized access to your data</li>
                  </ul>
                </div>
                <p className="mt-4 font-semibold text-gray-900">
                  Your sensitive legal data is protected with the same security standards used by major law firms and legal institutions.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
                4. Data Ownership and Control
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p className="font-semibold text-gray-900">
                  You own and control 100% of your data.
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Complete Ownership:</strong> All client data, case information, and documents belong to you</li>
                  <li><strong>No Third-Party Access:</strong> We do not access, read, or analyze your data for any purpose</li>
                  <li><strong>No Data Mining:</strong> We do not use your data for machine learning, analytics, or any other purpose</li>
                  <li><strong>Export Anytime:</strong> You can export or delete your data at any time</li>
                  <li><strong>Account Deletion:</strong> When you delete your account, all your data is permanently removed from our systems</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
                5. Your Rights
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access your personal data</li>
                  <li>Update or correct your information</li>
                  <li>Delete your account and data</li>
                  <li>Opt-out of email notifications</li>
                  <li>Export your data</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, please contact us using the information provided below.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                6. Third-Party Services
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  Lawzy uses trusted third-party service providers to deliver our platform. These providers 
                  are carefully selected based on their security standards and compliance certifications. 
                  All third-party services are bound by strict confidentiality agreements and data protection 
                  requirements.
                </p>
                <p>
                  We ensure that any third-party service we use maintains the same level of security and 
                  data protection standards that we require. Your data is never sold or shared with third 
                  parties for marketing purposes.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                7. Cookies and Tracking
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  We use essential cookies for authentication and session management. 
                  We do not use tracking cookies or third-party analytics without your consent.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                8. Changes to This Policy
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any changes 
                  by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
              
                9. Contact Us
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  If you have any questions about this Privacy Policy, please contact us:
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
