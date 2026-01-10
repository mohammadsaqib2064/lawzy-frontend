import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Building2, ArrowLeft, Mail } from 'lucide-react';

export default function OwnershipStatement() {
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
              <Building2 size={32} className="sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
              Ownership Statement
            </h1>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-gray-100 space-y-8"
          >
            <section>
              <div className="text-center space-y-6">
                <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                  <strong className="text-gray-900">Ownership Statement:</strong> Lawzy.online is a legal technology platform owned and operated by <strong className="text-gray-900">Muhammad Saqib</strong>.
                </p>
              </div>
            </section>

            <section className="pt-6 border-t border-gray-200">
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
                <Mail size={24} className="text-purple-600" />
                Contact Details
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed text-center">
                <p>
                  For any legal or business inquiries, you can reach us at:
                </p>
                <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-lg p-6 border border-purple-100">
                  <p className="font-semibold text-gray-900 mb-2">Email:</p>
                  <p className="text-gray-700">
                    <a href="mailto:lawzy.team@gmail.com" className="text-purple-600 hover:text-purple-700 underline font-medium">
                      lawzy.team@gmail.com
                    </a>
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

