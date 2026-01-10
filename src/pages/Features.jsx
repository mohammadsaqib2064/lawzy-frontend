import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Users, Briefcase, FileText, Bell, ArrowLeft, Check, Sparkles, ArrowRight } from 'lucide-react';
// Remove Button import - we'll use Link directly like Landing page

export default function Features() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: Users,
      title: 'Client Management',
      description: 'Organize all your client information in one place. Track contact details, case history, and status with easy search and filtering.',
      gradient: 'from-[#4F46E5] to-[#9333EA]',
      items: [
        'Complete client profiles with contact details',
        'Search and filter clients quickly',
        'Track client status and case associations',
        'Organized client database',
      ],
    },
    {
      icon: Briefcase,
      title: 'Case Tracking',
      description: 'Manage your cases with status tracking, priority levels, and deadline management. Associate cases with clients and track progress.',
      gradient: 'from-[#06B6D4] to-[#22D3EE]',
      items: [
        'Track case status and priority levels',
        'Set and monitor important deadlines',
        'Associate cases with clients',
        'Organized case list with search and filters',
      ],
    },
    {
      icon: FileText,
      title: 'Document Storage',
      description: 'Upload, organize, and access all your legal documents securely. Create templates and organize by case or client.',
      gradient: 'from-[#4F46E5] to-[#9333EA]',
      items: [
        'Upload and store documents securely',
        'Organize documents by case or client',
        'Track document status and metadata',
        'Quick search and filter capabilities',
        'Create reusable document templates',
      ],
    },
    {
      icon: Bell,
      title: 'Smart Reminders',
      description: 'Never miss a deadline. Set reminders with email notifications 5 minutes before. View in list or calendar format.',
      gradient: 'from-[#06B6D4] to-[#22D3EE]',
      items: [
        'Set reminders with date and time',
        'Email notifications 5 minutes before deadlines',
        'Priority levels for important dates',
        'List and calendar view options',
        'Track completed and upcoming reminders',
      ],
    },
  ];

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
        <div className="max-w-6xl mx-auto">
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
            className="text-center mb-8 sm:mb-10 lg:mb-12 w-full"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-full mb-3 sm:mb-4">
              <Sparkles size={18} className="text-purple-600" />
              <span className="text-sm sm:text-base font-medium text-purple-700">Complete Feature Set</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 sm:mb-8 w-full" style={{ lineHeight: '1.3' }}>
              <span className="block text-gray-900 mb-1" style={{ lineHeight: '1.3' }}>Features</span>
              <span className="block bg-gradient-to-r from-[#4F46E5] to-[#9333EA] bg-clip-text text-transparent" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: '1.3', display: 'block', paddingTop: '4px', paddingBottom: '2px' }}>
                Everything You Need
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mt-2">
              Everything you need to run your legal practice efficiently. From client management to deadline reminders, 
              Lawzy has all the tools to help you stay organized and focused.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="space-y-8 sm:space-y-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-gray-100"
                >
                  <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon size={32} className="sm:w-10 sm:h-10 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
                        {feature.title}
                      </h2>
                      <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                        {feature.description}
                      </p>
                      <ul className="space-y-2 sm:space-y-3">
                        {feature.items.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <Check size={20} className={`${feature.gradient.includes('purple') ? 'text-[#9333EA]' : 'text-[#22D3EE]'} flex-shrink-0 mt-0.5`} />
                            <span className="text-sm sm:text-base text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CTA Section - Exact same as Landing page */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-12 sm:mt-16"
          >
            <div className="bg-gradient-to-r from-[#4F46E5] to-[#9333EA] rounded-2xl p-8 sm:p-10 lg:p-12 text-center shadow-2xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-white mb-3 sm:mb-4">
                Ready to Simplify Your Practice?
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
                Join solo lawyers and small firms who are managing their practice more efficiently with Lawzy. Start your free trial today.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#9333EA] rounded-lg font-semibold hover:shadow-xl transition-all text-sm sm:text-base"
                  >
                    Sign Up Free
                    <ArrowRight size={18} className="sm:w-5 sm:h-5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/10 text-white border-2 border-white/30 rounded-lg font-semibold hover:bg-white/20 transition-all text-sm sm:text-base"
                  >
                    Login to Your Account
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
