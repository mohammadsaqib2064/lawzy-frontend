import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Receipt, ArrowLeft, AlertCircle, CheckCircle, XCircle, Mail, Info } from 'lucide-react';

export default function RefundPolicy() {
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
              <Receipt size={32} className="sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
              Refund Policy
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
                1. Free Plans and Trial Period
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <p>
                    Lawzy offers a <strong className="text-gray-900">Starter Plan that is completely free forever</strong>. 
                    You can use it as long as you want with no time restrictions or payment required.
                  </p>
                </div>
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <CheckCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <p>
                    For the <strong className="text-gray-900">Professional Plan (Rs. 1,499 per month)</strong>, we offer a 
                    <strong className="text-gray-900"> 14-day free trial</strong>. During this trial period, you can access 
                    all features of the Professional Plan at no cost. No credit card is required to start your free trial.
                  </p>
                </div>
                <p>
                  We believe this allows you to fully evaluate our service—try the free Starter Plan forever, or test 
                  all Professional features for 14 days—before making any payment commitment.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
                2. Refund Policy for Paid Plans
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <div className="flex items-start gap-3 p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <XCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-2">No Refunds After Payment</p>
                    <p>
                      Once you have completed your 14-day free trial and processed a payment for the 
                      <strong className="text-gray-900"> Professional Plan (Rs. 1,499 per month)</strong>, 
                      <strong className="text-gray-900"> no refunds will be issued</strong> under any circumstances.
                    </p>
                  </div>
                </div>
                <p>
                  This policy is in place because:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>You have access to a completely free Starter Plan that you can use forever to evaluate basic features</li>
                  <li>You have already had a full 14 days to evaluate all Professional Plan features during the free trial period</li>
                  <li>Once payment is processed, you gain immediate access to all Professional Plan features</li>
                  <li>Our subscription is a month-to-month service, and you can cancel at any time to prevent future charges</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                3. Subscription Cancellation
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  While refunds are not available after payment, you have complete control over your subscription:
                </p>
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle size={18} className="text-blue-600 flex-shrink-0 mt-1" />
                    <p><strong className="text-gray-900">Cancel Anytime:</strong> You can cancel your subscription at any time from your account settings</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle size={18} className="text-blue-600 flex-shrink-0 mt-1" />
                    <p><strong className="text-gray-900">No Future Charges:</strong> After cancellation, you will not be charged for subsequent billing cycles</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle size={18} className="text-blue-600 flex-shrink-0 mt-1" />
                    <p><strong className="text-gray-900">Access Until Period Ends:</strong> Your account will remain active until the end of your current billing period</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                4. Free Starter Plan
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  The <strong className="text-gray-900">Starter Plan is completely free</strong> and does not require any payment. 
                  Since no payment is processed for the Starter Plan, refunds do not apply to this plan.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                5. Payment Issues and Disputes
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  If you experience any technical issues with payment processing or unauthorized charges, please contact 
                  us immediately. We will investigate and resolve legitimate payment issues on a case-by-case basis.
                </p>
                <p>
                  For billing disputes or questions about charges, we recommend:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Reviewing your account billing history</li>
                  <li>Checking your email for payment confirmations</li>
                  <li>Contacting our support team with your account details</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4">
                6. Changes to This Policy
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  We reserve the right to update or modify this Refund Policy at any time. Any changes will be 
                  effective immediately upon posting on this page. Your continued use of Lawzy after any changes 
                  constitutes acceptance of the updated policy.
                </p>
                <p className="text-sm text-gray-500">
                  We recommend reviewing this policy periodically to stay informed about our refund practices.
                </p>
              </div>
            </section>

            <section className="pt-6 border-t border-gray-200">
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center gap-3">
                <Mail size={24} className="text-purple-600" />
                Contact Us
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  If you have any questions about this Refund Policy, please contact us:
                </p>
                <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-lg p-6 border border-purple-100">
                  <p className="font-semibold text-gray-900 mb-2">Lawzy Support Team</p>
                  <p className="text-gray-700">
                    Email: <Link to="/contact" className="text-purple-600 hover:text-purple-700 underline">Contact Us</Link>
                  </p>
                  <p className="text-gray-700 mt-2">
                    Or visit our <Link to="/contact" className="text-purple-600 hover:text-purple-700 underline">Contact Page</Link> for more ways to reach us.
                  </p>
                </div>
              </div>
            </section>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

