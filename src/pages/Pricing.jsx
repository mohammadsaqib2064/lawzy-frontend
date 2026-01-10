import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Check, Sparkles, ArrowLeft, X } from 'lucide-react';
import Button from '../components/ui/Button';

const plans = [
  {
    name: 'Starter',
    price: 0,
    description: 'Ideal for individual lawyers starting their practice',
    features: [
      { text: 'Up to 10 Clients', included: true },
      { text: 'Up to 10 Cases', included: true },
      { text: '50 Documents storage', included: true },
      { text: '5 Document Templates', included: true },
      { text: '10 Active Reminders at a time', included: true },
      { text: 'Email Notifications', included: false },
      { text: 'Priority customer support', included: false },
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: 1499,
    description: 'Perfect for small law firms and expanding practices',
    features: [
      { text: 'Unlimited Clients', included: true },
      { text: 'Unlimited Cases', included: true },
      { text: 'Unlimited Documents storage', included: true },
      { text: 'Unlimited Document Templates', included: true },
      { text: 'Unlimited Active Reminders', included: true },
      { text: 'Email Notifications', included: true },
      { text: 'Priority customer support', included: true },
    ],
    popular: true,
  },
];

const comparisonFeatures = [
  { name: 'Clients', starter: 'Up to 10', professional: 'Unlimited' },
  { name: 'Cases', starter: 'Up to 10', professional: 'Unlimited' },
  { name: 'Documents Storage', starter: '50', professional: 'Unlimited' },
  { name: 'Document Templates', starter: '5', professional: 'Unlimited' },
  { name: 'Active Reminders', starter: '10 at a time', professional: 'Unlimited' },
  { name: 'Email Notifications', starter: false, professional: true },
  { name: 'Priority customer support', starter: false, professional: true },
];

export default function Pricing() {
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
        <div className="max-w-7xl mx-auto">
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
              <span className="text-sm sm:text-base font-medium text-purple-700">Free Signup Available</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 sm:mb-8 w-full" style={{ lineHeight: '1.3' }}>
              <span className="block text-gray-900 mb-1" style={{ lineHeight: '1.3' }}>Simple, Transparent</span>
              <span className="block bg-gradient-to-r from-[#4F46E5] to-[#9333EA] bg-clip-text text-transparent" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: '1.3', display: 'block', paddingTop: '4px', paddingBottom: '2px' }}>
                Pricing
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mt-2">
              Choose the plan that fits your practice. Starter Plan is free forever, Professional Plan includes 14-day free trial—no credit card required.
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                className={`relative bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border-2 ${
                  plan.popular
                    ? 'border-primary-end scale-105 md:scale-110'
                    : 'border-gray-100'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-[#4F46E5] to-[#9333EA] text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-2">
                    {plan.price === 0 ? (
                      <span className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">Free</span>
                    ) : (
                      <>
                        <span className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">Rs. {plan.price.toLocaleString()}</span>
                        <span className="text-gray-600">/month</span>
                      </>
                    )}
                  </div>
                </div>
                <ul className="space-y-3 sm:space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      {feature.included ? (
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check size={14} className="text-white" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <X size={14} className="text-gray-400" />
                        </div>
                      )}
                      <span className={`text-sm sm:text-base ${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to="/signup" className="block">
                  <Button
                    className={`w-full py-3 sm:py-4 text-base sm:text-lg font-semibold ${
                      plan.popular
                        ? 'bg-gradient-to-r from-[#4F46E5] to-[#9333EA] text-white'
                        : ''
                    }`}
                    variant={plan.popular ? undefined : 'outline'}
                  >
                    {plan.price === 0 ? 'Signup For Free' : 'Start Free Trial'}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Comparison Table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-gray-100 mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 text-center mb-6 sm:mb-8">
              Compare Plans
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Feature</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Starter</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Professional</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-4 px-4 text-sm sm:text-base text-gray-700 font-medium">
                        {feature.name}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {typeof feature.starter === 'boolean' ? (
                          feature.starter ? (
                            <Check className="w-5 h-5 text-status-success mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm sm:text-base text-gray-700">{feature.starter}</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {typeof feature.professional === 'boolean' ? (
                          feature.professional ? (
                            <Check className="w-5 h-5 text-status-success mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm sm:text-base text-gray-700">{feature.professional}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-6 sm:p-8 lg:p-10 border border-purple-100 text-center"
          >
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              What you get
            </h3>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm sm:text-base text-gray-700">
              <div className="flex items-center gap-2">
                <Check size={18} className="text-purple-600" />
                <span>Starter Plan: Free forever</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={18} className="text-purple-600" />
                <span>Professional Plan: 14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={18} className="text-purple-600" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={18} className="text-purple-600" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
