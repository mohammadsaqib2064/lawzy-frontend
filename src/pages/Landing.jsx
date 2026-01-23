import { motion } from 'framer-motion';
import { ArrowRight, Check, Users, Briefcase, FileText, Bell, Calendar, Shield, Clock, Mail, Zap, Lock, Star, ArrowLeft, Sparkles, Database, Eye } from 'lucide-react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Redirect authenticated users to dashboard
  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-end"></div>
          <p className="mt-2 text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Remove handleFooterLink function - no longer needed

  return (
    <>
      {/* Structured Data for SEO */}
      {/* Organization Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Lawzy",
          "url": "https://lawzy.online",
          "logo": "https://lawzy.online/logo.png",
          "description": "Legal practice management software for solo lawyers and small law firms",
          "email": "lawzy.team@gmail.com",
          "contactPoint": {
            "@type": "ContactPoint",
            "email": "lawzy.team@gmail.com",
            "contactType": "Customer Service"
          },
          "sameAs": [
            "https://lawzy.online"
          ]
        })}
      </script>

      {/* SoftwareApplication Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "Lawzy",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "ratingCount": "150"
          },
          "description": "Legal practice management software for solo lawyers and small law firms. Manage clients, cases, documents, and deadlines in one place.",
          "url": "https://lawzy.online",
          "logo": "https://lawzy.online/logo.png",
          "screenshot": "https://lawzy.online/screenshot.png",
          "featureList": [
            "Client Management",
            "Case Tracking",
            "Document Storage",
            "Smart Reminders",
            "Email Notifications",
            "Deadline Management"
          ],
          "audience": {
            "@type": "Audience",
            "audienceType": "Solo Lawyers and Small Law Firms"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Lawzy",
            "logo": {
              "@type": "ImageObject",
              "url": "https://lawzy.online/logo.png"
            }
          }
        })}
      </script>

      {/* BreadcrumbList Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://lawzy.online"
            }
          ]
        })}
      </script>

      {/* FAQ Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is Lawzy?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Lawzy is a legal practice management software designed specifically for solo lawyers and small law firms. It helps you manage clients, track cases, store documents, and never miss deadlines with automated email reminders."
              }
            },
            {
              "@type": "Question",
              "name": "Who is Lawzy for?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Lawzy is built for solo practitioners and small law firms (2-5 lawyers) who need simple, effective practice management without enterprise-level complexity."
              }
            },
            {
              "@type": "Question",
              "name": "Is Lawzy free?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Lawzy offers a free Starter Plan that you can use forever. For the Professional Plan, we offer a 14-day free trial. You can sign up and start using the platform without a credit card."
              }
            },
            {
              "@type": "Question",
              "name": "What features does Lawzy offer?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Lawzy includes client management, case tracking, document storage, smart reminders with email notifications, deadline management, and more - all in one place."
              }
            },
            {
              "@type": "Question",
              "name": "Is my data secure?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, your data is protected with enterprise-grade security. All information is encrypted and stored securely in the cloud. We guarantee that your data will never be shared, sold, or accessed by anyone."
              }
            }
          ]
        })}
      </script>

      <div className="min-h-screen bg-white">
        {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 sm:gap-3"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center shadow-lg">
              <span className="text-white font-heading font-bold text-base sm:text-lg">L</span>
            </div>
            <span className="text-lg sm:text-xl font-heading font-bold text-gray-900">Lawzy</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-2 sm:gap-4"
          >
            {user ? (
              <Link
                to="/dashboard"
                className="px-3 sm:px-5 py-1.5 sm:py-2 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] text-white rounded-lg text-sm sm:text-base font-semibold hover:shadow-lg transition-all"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm sm:text-base text-gray-700 hover:text-gray-900 font-medium transition-colors px-2 sm:px-0">
                  Login
                </Link>
                <button
                  onClick={() => {
                    const betaSection = document.getElementById('beta-program');
                    if (betaSection) {
                      betaSection.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      navigate('/signup');
                    }
                  }}
                  className="px-3 sm:px-5 py-1.5 sm:py-2 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] text-white rounded-lg text-sm sm:text-base font-semibold hover:shadow-lg transition-all"
                >
                  Join Beta
                </button>
              </>
            )}
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 rounded-full text-xs sm:text-sm font-medium text-purple-700 mb-4 sm:mb-6">
                <Star size={14} className="fill-purple-600 text-purple-600" />
                <span>60-Day Free Beta Phase</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
                Pakistan's Most Trusted
                <span className="block bg-gradient-to-r from-[#4F46E5] to-[#9333EA] bg-clip-text text-transparent">
                  Digital Diary for Lawyers
                </span>
                <span className="block text-2xl sm:text-3xl md:text-4xl text-purple-600 mt-2">
                  (Beta Phase)
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 leading-relaxed">
                Experience the future of legal practice.
              </p>
              
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Join our 20 founding members and get a <span className="font-bold text-purple-600">Lifetime 50% Discount</span> after the beta.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
                {user ? (
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                    <Link
                      to="/dashboard"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] text-white rounded-lg font-semibold hover:shadow-lg shadow-lg shadow-purple-500/30 transition-all text-sm sm:text-base"
                    >
                      Go to Dashboard
                      <ArrowRight size={18} className="sm:w-5 sm:h-5" />
                    </Link>
                  </motion.div>
                ) : (
                  <>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                      <Link
                        to="/signup"
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] text-white rounded-lg font-semibold hover:shadow-lg shadow-lg shadow-purple-500/30 transition-all text-sm sm:text-base"
                      >
                        Get Started Free
                        <ArrowRight size={18} className="sm:w-5 sm:h-5" />
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                      <Link
                        to="/login"
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-gray-900 rounded-lg font-semibold border-2 border-gray-200 hover:border-gray-300 transition-colors text-sm sm:text-base"
                      >
                        Login to Your Account
                      </Link>
                    </motion.div>
                  </>
                )}
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Check size={16} className="sm:w-[18px] sm:h-[18px] text-[#9333EA]" />
                  <span>Free signup available</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="sm:w-[18px] sm:h-[18px] text-[#9333EA]" />
                  <span>Setup in minutes</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative mt-8 lg:mt-0"
            >
              <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl">
                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                  {/* Browser Bar */}
                  <div className="bg-gray-50 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-200">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-2 py-1 mx-2 text-xs text-gray-400">
                      lawzy.online
                    </div>
                  </div>
                  
                  {/* Dashboard Preview */}
                  <div className="p-4 sm:p-6 bg-white">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-6 sm:h-8 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] rounded-lg w-32 sm:w-40 flex items-center justify-center">
                        <span className="text-white text-xs sm:text-sm font-semibold">Dashboard</span>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                          <span className="text-white text-xs sm:text-sm font-semibold">L</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4">
                      <div className="bg-gradient-to-br from-[#4F46E5]/10 to-[#9333EA]/10 rounded-lg p-3 sm:p-4 border border-purple-100">
                        <div className="flex items-center gap-2 mb-2">
                          <Users size={16} className="text-purple-600" />
                          <span className="text-xs sm:text-sm text-gray-600 font-medium">Clients</span>
                        </div>
                        <div className="h-6 sm:h-8 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] rounded mb-2 flex items-center justify-center">
                          <span className="text-white text-lg sm:text-2xl font-bold">24</span>
                        </div>
                        <div className="h-2 sm:h-3 bg-purple-200 rounded w-20"></div>
                      </div>
                      <div className="bg-gradient-to-br from-[#06B6D4]/10 to-[#22D3EE]/10 rounded-lg p-3 sm:p-4 border border-cyan-100">
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase size={16} className="text-cyan-600" />
                          <span className="text-xs sm:text-sm text-gray-600 font-medium">Cases</span>
                        </div>
                        <div className="h-6 sm:h-8 bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] rounded mb-2 flex items-center justify-center">
                          <span className="text-white text-lg sm:text-2xl font-bold">18</span>
                        </div>
                        <div className="h-2 sm:h-3 bg-cyan-200 rounded w-16"></div>
                      </div>
                    </div>
                    
                    {/* Table Preview */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                        <div className="h-2 bg-gray-300 rounded flex-1"></div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-white rounded">
                        <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                        <div className="h-2 bg-gray-200 rounded flex-1"></div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-white rounded">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <div className="h-2 bg-gray-200 rounded flex-1"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-2xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Overview Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              Everything You Need to Run Your Practice
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              A complete practice management solution designed for solo lawyers and small law firms.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: Users,
                title: 'Client Management',
                description: 'Organize all your client information in one place. Track contact details, case history, and status with easy search and filtering.',
                gradient: 'from-[#4F46E5] to-[#9333EA]',
              },
              {
                icon: Briefcase,
                title: 'Case Tracking',
                description: 'Manage your cases with status tracking, priority levels, and deadline management. Associate cases with clients and track progress.',
                gradient: 'from-[#06B6D4] to-[#22D3EE]',
              },
              {
                icon: FileText,
                title: 'Document Storage',
                description: 'Upload, organize, and access all your legal documents securely. Create templates and organize by case or client.',
                gradient: 'from-[#4F46E5] to-[#9333EA]',
              },
              {
                icon: Bell,
                title: 'Smart Reminders',
                description: 'Never miss a deadline. Set reminders with email notifications 5 minutes before. View in list or calendar format.',
                gradient: 'from-[#06B6D4] to-[#22D3EE]',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <feature.icon size={24} className="sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              Built for Solo Lawyers & Small Firms
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 px-4">
              Simple, focused tools designed specifically for solo practitioners and small law firms (2-5 lawyers)
            </p>
          </motion.div>

          <div className="space-y-12 sm:space-y-16">
            {/* Client Management Feature */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center mb-4 sm:mb-6 shadow-lg">
                  <Users size={24} className="sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">Client Management</h3>
                <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
                  Keep all your client information organized and accessible. Add, edit, and search clients with ease. 
                  Track contact information, case associations, and communication history in one centralized location.
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    'Complete client profiles with contact details',
                    'Search and filter clients quickly',
                    'Track client status and case associations',
                    'Organized client database',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 sm:gap-3">
                      <Check size={18} className="sm:w-5 sm:h-5 text-[#9333EA] flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl mt-8 lg:mt-0"
              >
                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                  {/* Browser Bar */}
                  <div className="bg-gray-50 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-200">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-2 py-1 mx-2 text-xs text-gray-400">
                      lawzy.online
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-4 sm:p-6 bg-white">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-6 sm:h-8 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] rounded-lg w-24 sm:w-32 flex items-center justify-center">
                        <span className="text-white text-xs sm:text-sm font-semibold">Clients</span>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                          <Users size={16} className="sm:w-5 sm:h-5 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Client List */}
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3 p-2.5 bg-gradient-to-r from-[#4F46E5]/5 to-[#9333EA]/5 rounded-lg border border-purple-100">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-semibold">JD</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs sm:text-sm font-semibold text-gray-900">John Doe</span>
                            <div className="h-2 bg-green-500 rounded-full w-2"></div>
                          </div>
                          <span className="text-xs text-gray-500">john.doe@email.com</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-400 to-gray-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-semibold">SM</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs sm:text-sm font-semibold text-gray-700">Sarah Miller</span>
                            <div className="h-2 bg-gray-400 rounded-full w-2"></div>
                          </div>
                          <span className="text-xs text-gray-500">sarah.m@email.com</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-400 to-gray-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-semibold">RK</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs sm:text-sm font-semibold text-gray-700">Robert Kim</span>
                            <div className="h-2 bg-gray-400 rounded-full w-2"></div>
                          </div>
                          <span className="text-xs text-gray-500">robert.kim@email.com</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Case Tracking Feature */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:order-2"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] flex items-center justify-center mb-4 sm:mb-6 shadow-lg">
                  <Briefcase size={24} className="sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">Case Tracking</h3>
                <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
                  Manage all your cases with clear organization and status tracking. Set priorities, track deadlines, 
                  and monitor case progress. Keep everything organized so you can focus on your clients.
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    'Track case status and priority levels',
                    'Set and monitor important deadlines',
                    'Associate cases with clients',
                    'Organized case list with search and filters',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 sm:gap-3">
                      <Check size={18} className="sm:w-5 sm:h-5 text-[#22D3EE] flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:order-1 bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl mt-8 lg:mt-0"
              >
                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                  {/* Browser Bar */}
                  <div className="bg-gray-50 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-200">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-2 py-1 mx-2 text-xs text-gray-400">
                      lawzy.online
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-4 sm:p-6 bg-white">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-6 sm:h-8 bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] rounded-lg w-20 sm:w-28 flex items-center justify-center">
                        <span className="text-white text-xs sm:text-sm font-semibold">Cases</span>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] flex items-center justify-center">
                          <Briefcase size={16} className="sm:w-5 sm:h-5 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Case List */}
                    <div className="space-y-2.5">
                      <div className="p-2.5 bg-gradient-to-r from-[#06B6D4]/5 to-[#22D3EE]/5 rounded-lg border border-cyan-100">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs sm:text-sm font-semibold text-gray-900 truncate flex-1 min-w-0">Contract Review</span>
                          <div className="bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] rounded-full px-2.5 py-1 flex-shrink-0">
                            <span className="text-white text-xs font-medium whitespace-nowrap">Active</span>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">Client: John Doe</p>
                        <p className="text-xs text-gray-400">Due: Dec 20, 2024</p>
                      </div>
                      <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate flex-1 min-w-0">Litigation Case</span>
                          <div className="bg-gray-300 rounded-full px-2.5 py-1 flex-shrink-0">
                            <span className="text-gray-700 text-xs font-medium whitespace-nowrap">Pending</span>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">Client: Sarah Miller</p>
                        <p className="text-xs text-gray-400">Due: Jan 5, 2025</p>
                      </div>
                      <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate flex-1 min-w-0">Merger Agreement</span>
                          <div className="bg-gray-300 rounded-full px-2.5 py-1 flex-shrink-0">
                            <span className="text-gray-700 text-xs font-medium whitespace-nowrap">Pending</span>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">Client: Robert Kim</p>
                        <p className="text-xs text-gray-400">Due: Jan 15, 2025</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Document Storage Feature */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center mb-4 sm:mb-6 shadow-lg">
                  <FileText size={24} className="sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">Document Storage</h3>
                <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
                  Upload and organize all your legal documents in one secure location. Access files quickly, 
                  track document status, and keep everything organized by case or client.
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    'Upload and store documents securely',
                    'Organize documents by case or client',
                    'Track document status and metadata',
                    'Quick search and filter capabilities',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 sm:gap-3">
                      <Check size={18} className="sm:w-5 sm:h-5 text-[#9333EA] flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl mt-8 lg:mt-0"
              >
                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                  {/* Browser Bar */}
                  <div className="bg-gray-50 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-200">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-2 py-1 mx-2 text-xs text-gray-400">
                      lawzy.online
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-4 sm:p-6 bg-white">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-6 sm:h-8 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] rounded-lg w-28 sm:w-36 flex items-center justify-center">
                        <span className="text-white text-xs sm:text-sm font-semibold">Documents</span>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                          <FileText size={16} className="sm:w-5 sm:h-5 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Document Grid */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded mb-2 flex items-center justify-center">
                          <FileText size={16} className="text-white" />
                        </div>
                        <p className="text-xs font-semibold text-purple-900 mb-1">Contract.pdf</p>
                        <p className="text-xs text-purple-600">2.4 MB</p>
                      </div>
                      <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-3 border border-indigo-200">
                        <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded mb-2 flex items-center justify-center">
                          <FileText size={16} className="text-white" />
                        </div>
                        <p className="text-xs font-semibold text-indigo-900 mb-1">Agreement.docx</p>
                        <p className="text-xs text-indigo-600">1.8 MB</p>
                      </div>
                      <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-3 border border-pink-200">
                        <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-pink-600 rounded mb-2 flex items-center justify-center">
                          <FileText size={16} className="text-white" />
                        </div>
                        <p className="text-xs font-semibold text-pink-900 mb-1">Brief.pdf</p>
                        <p className="text-xs text-pink-600">3.1 MB</p>
                      </div>
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 border border-blue-200">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded mb-2 flex items-center justify-center">
                          <FileText size={16} className="text-white" />
                        </div>
                        <p className="text-xs font-semibold text-blue-900 mb-1">Report.pdf</p>
                        <p className="text-xs text-blue-600">1.2 MB</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Reminders Feature */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:order-2"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] flex items-center justify-center mb-4 sm:mb-6 shadow-lg">
                  <Bell size={24} className="sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">Smart Reminders & Deadlines</h3>
                <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
                  Never miss an important deadline or follow-up. Set reminders for court dates, filing deadlines, 
                  client meetings, and any other important dates. Get email notifications 5 minutes before deadlines.
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    'Set reminders with date and time',
                    'Email notifications 5 minutes before deadlines',
                    'Priority levels for important dates',
                    'List and calendar view options',
                    'Track completed and upcoming reminders',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 sm:gap-3">
                      <Check size={18} className="sm:w-5 sm:h-5 text-[#22D3EE] flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:order-1 bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl mt-8 lg:mt-0"
              >
                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                  {/* Browser Bar */}
                  <div className="bg-gray-50 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-200">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-2 py-1 mx-2 text-xs text-gray-400">
                      lawzy.online
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-4 sm:p-6 bg-white">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-6 sm:h-8 bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] rounded-lg w-28 sm:w-36 flex items-center justify-center">
                        <span className="text-white text-xs sm:text-sm font-semibold">Reminders</span>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] flex items-center justify-center">
                          <Bell size={16} className="sm:w-5 sm:h-5 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Reminder List */}
                    <div className="space-y-2.5">
                      <div className="p-2.5 bg-gradient-to-r from-[#06B6D4]/5 to-[#22D3EE]/5 rounded-lg border border-cyan-100">
                        <div className="flex items-start gap-2.5">
                          <div className="w-2 h-2 rounded-full bg-cyan-500 mt-1.5 flex-shrink-0"></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-gray-900 mb-1">Court Hearing</p>
                            <p className="text-xs text-gray-500 mb-1">Case: Contract Review</p>
                            <p className="text-xs text-cyan-600">Dec 20, 2024 at 2:00 PM</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-start gap-2.5">
                          <div className="w-2 h-2 rounded-full bg-gray-400 mt-1.5 flex-shrink-0"></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-1">Filing Deadline</p>
                            <p className="text-xs text-gray-500 mb-1">Case: Litigation</p>
                            <p className="text-xs text-gray-400">Jan 5, 2025 at 5:00 PM</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-start gap-2.5">
                          <div className="w-2 h-2 rounded-full bg-gray-400 mt-1.5 flex-shrink-0"></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-1">Client Meeting</p>
                            <p className="text-xs text-gray-500 mb-1">Case: Merger</p>
                            <p className="text-xs text-gray-400">Jan 15, 2025 at 10:00 AM</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Lawzy Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-4 sm:mb-6">
                Why Solo Lawyers & Small Firms Choose Lawzy
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8">
                Built specifically for solo practitioners and small law firms who need a straightforward, reliable way to manage their practice.
              </p>
              
              <div className="space-y-4 sm:space-y-6">
                {[
                  { icon: Shield, title: 'Secure & Reliable', description: 'Your data is protected with enterprise-grade security. Access your practice information anytime, anywhere with cloud-based storage.' },
                  { icon: Clock, title: 'Save Time', description: 'Spend less time on administrative tasks and more time practicing law. Automate reminders, organize everything in one place, and reclaim hours every week.' },
                  { icon: Mail, title: 'Automated Reminders', description: 'Never miss a deadline with automated email reminders sent 5 minutes before important dates. Stay organized effortlessly.' },
                  { icon: Zap, title: 'Easy to Use', description: 'No complex setup required. Get started in minutes with an intuitive interface designed specifically for lawyers.' },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-start gap-3 sm:gap-4"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center flex-shrink-0 shadow-md">
                      <item.icon size={20} className="sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-heading font-bold text-gray-900 mb-1 sm:mb-2">{item.title}</h3>
                      <p className="text-sm sm:text-base text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 sm:p-8 shadow-xl mt-8 lg:mt-0"
            >
              <div className="bg-white rounded-xl p-5 sm:p-6 shadow-lg">
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-4 sm:mb-6">Simple. Focused. Effective.</h3>
                <div className="space-y-3 sm:space-y-4">
                  {[
                    'No complex setup required',
                    'Intuitive interface designed for lawyers',
                    'Access from any device',
                    'Regular updates and improvements',
                    'Dedicated support when you need it',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 sm:gap-3">
                      <Check size={18} className="sm:w-5 sm:h-5 text-[#9333EA] flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gradient-to-b from-white via-gray-50 to-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              Why Choose Lawzy?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Everything you need to run your practice efficiently, without the complexity.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Lock,
                title: 'Secure & Private',
                description: 'Your data is protected with enterprise-grade security. All information is encrypted and stored securely in the cloud.',
                color: 'text-purple-600',
                bgColor: 'bg-purple-50',
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Quick access to all your information. Search clients, cases, and documents in seconds with our optimized interface.',
                color: 'text-cyan-600',
                bgColor: 'bg-cyan-50',
              },
              {
                icon: Mail,
                title: 'Automated Reminders',
                description: 'Never miss a deadline. Get email notifications 5 minutes before important dates. Stay organized automatically.',
                color: 'text-purple-600',
                bgColor: 'bg-purple-50',
              },
              {
                icon: Calendar,
                title: 'Easy Organization',
                description: 'Organize clients, cases, and documents with intuitive categories. Everything is just a click away.',
                color: 'text-cyan-600',
                bgColor: 'bg-cyan-50',
              },
              {
                icon: Shield,
                title: 'Reliable & Trusted',
                description: 'Built on modern, reliable technology. Your practice data is safe, backed up, and accessible anytime.',
                color: 'text-purple-600',
                bgColor: 'bg-purple-50',
              },
              {
                icon: Clock,
                title: 'Save Time',
                description: 'Spend less time on administrative tasks. Focus on practicing law while Lawzy handles the organization. Reclaim hours every week.',
                color: 'text-cyan-600',
                bgColor: 'bg-cyan-50',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-lg border border-gray-100 transition-all"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${benefit.bgColor} flex items-center justify-center mb-4`}>
                  <benefit.icon size={24} className={`sm:w-7 sm:h-7 ${benefit.color}`} />
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perfect For Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              Perfect For
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Designed specifically for solo practitioners and small law firms who need simple, effective practice management.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center mb-4 shadow-lg">
                <Users size={28} className="text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-3">Solo Practitioners</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4">
                Individual lawyers managing their own practice. Perfect for those who need simple, focused tools without unnecessary complexity.
              </p>
              <ul className="space-y-2">
                {[
                  'Individual practice management',
                  'Simple client and case tracking',
                  'Personal document storage',
                  'Deadline reminders',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={18} className="text-[#9333EA] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] flex items-center justify-center mb-4 shadow-lg">
                <Briefcase size={28} className="text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-3">Small Law Firms</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4">
                Small law firms with 2-5 lawyers. Ideal for teams who need basic practice management without enterprise-level complexity.
              </p>
              <ul className="space-y-2">
                {[
                  'Team practice management',
                  'Shared client database',
                  'Collaborative case tracking',
                  'Centralized document storage',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={18} className="text-[#22D3EE] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              How It Works
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Get started in minutes. No complex setup, no learning curve.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                step: '01',
                title: 'Sign Up Free',
                description: 'Create your account in seconds. Start with free signup.',
                gradient: 'from-[#4F46E5] to-[#9333EA]',
              },
              {
                step: '02',
                title: 'Add Your Data',
                description: 'Import or add your clients, cases, and documents. Everything is organized automatically.',
                gradient: 'from-[#06B6D4] to-[#22D3EE]',
              },
              {
                step: '03',
                title: 'Start Managing',
                description: 'Track cases, set reminders, and manage your practice efficiently. Get email notifications for deadlines.',
                gradient: 'from-[#4F46E5] to-[#9333EA]',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="text-center"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${item.gradient} text-white font-bold text-xl mb-4 shadow-lg`}>
                  {item.step}
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Beta Program Section */}
      <section id="beta-program" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gradient-to-b from-white via-gray-50 to-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 sm:p-10 lg:p-12 shadow-2xl border-2 border-purple-100"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-full mb-4">
                <Sparkles size={18} className="text-purple-600" />
                <span className="text-sm sm:text-base font-semibold text-purple-700">Beta Program</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-4">
                Free for 60 Days
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                Join our exclusive beta program and get lifetime benefits
              </p>
            </div>

            <div className="space-y-4 sm:space-y-5 mb-8">
              <div className="flex items-start gap-3 sm:gap-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-100">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-base sm:text-lg mb-1">Unlimited Case & Client Storage</p>
                  <p className="text-sm sm:text-base text-gray-600">Store unlimited clients and cases without any restrictions</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border border-cyan-100">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-base sm:text-lg mb-1">Instant PDF & CSV Export for Court Records</p>
                  <p className="text-sm sm:text-base text-gray-600">Export your case and client data instantly for court submissions</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-100">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-base sm:text-lg mb-1">Automated Hearing Reminders</p>
                  <p className="text-sm sm:text-base text-gray-600">Never miss a court hearing with automated email reminders</p>
                </div>
              </div>

            </div>

            <div className="text-center">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] text-white rounded-lg font-bold text-base sm:text-lg hover:shadow-xl transition-all"
              >
                Register for Free Beta
                <ArrowRight size={20} className="sm:w-6 sm:h-6" />
              </Link>
              <p className="text-xs sm:text-sm text-gray-500 mt-4">
                Limited to 20 founding members • Lifetime 50% discount after beta
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Security & Privacy Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
              <Shield size={32} className="sm:w-10 sm:h-10 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              Your Data is 100% Safe and Private
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              We guarantee that your sensitive legal data will never be shared, sold, or accessed by anyone. 
              Your client information, case details, and documents remain completely confidential.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Lock,
                title: 'End-to-End Encryption',
                description: 'All your data is encrypted in transit and at rest using industry-standard AES-256 encryption. Your sensitive legal information is protected with bank-level security.',
                gradient: 'from-[#4F46E5] to-[#9333EA]',
              },
              {
                icon: Shield,
                title: 'Zero Data Sharing',
                description: 'We guarantee that your data will NEVER be shared, sold, or disclosed to any third parties, advertisers, or marketing companies. Your data stays yours.',
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                icon: Database,
                title: 'Complete Privacy',
                description: 'Only you can access your account and data. Our team cannot view your client information, cases, or documents. Your attorney-client privilege is protected.',
                gradient: 'from-[#06B6D4] to-[#22D3EE]',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl p-6 sm:p-8 shadow-lg border-2 border-gray-100 hover:border-purple-200 transition-all"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${item.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <item.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-10 sm:mt-12 text-center"
          >
            <Link
              to="/privacy"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#9333EA] hover:text-[#4F46E5] transition-colors"
            >
              Read our complete Privacy Policy
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-8 sm:mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center shadow-lg">
                  <span className="text-white font-heading font-bold text-lg sm:text-xl">L</span>
                </div>
                <span className="text-xl sm:text-2xl font-heading font-bold text-white">Lawzy</span>
              </div>
              <p className="text-sm sm:text-base text-gray-400 mb-4 leading-relaxed">
                Practice management software designed for solo lawyers and small law firms. Simple, secure, and efficient.
              </p>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <p>
                  Email: <a href="mailto:lawzy.team@gmail.com" className="hover:text-white transition-colors underline">lawzy.team@gmail.com</a>
                </p>
                <p>Website: lawzy.online</p>
              </div>
            </div>
            
            {/* Features Section */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-base sm:text-lg">Features</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/signup" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <span>Client Management</span>
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <span>Case Tracking</span>
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <span>Document Storage</span>
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <span>Smart Reminders</span>
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Resources Section */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-base sm:text-lg">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/features" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => {
                      const betaSection = document.getElementById('beta-program');
                      if (betaSection) {
                        betaSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
                  >
                    Join Beta
                  </button>
                </li>
                <li>
                  <Link to="/privacy" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="/ownership-statement" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors">
                    Ownership Statement
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Account Section */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-base sm:text-lg">Get Started</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/signup" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors">
                    Sign Up Free
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors">
                    Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-6 sm:pt-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-gray-400 text-center sm:text-left">
                  &copy; {new Date().getFullYear()} Lawzy. All rights reserved.
                </p>
                <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
                  <span className="flex items-center gap-2">
                    <Lock size={14} className="text-green-400" />
                    <span>Secure & Encrypted</span>
                  </span>
                  <span className="px-2 py-1 bg-gray-800 rounded text-purple-300">Beta Version 1.0.0</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs sm:text-sm text-gray-500">
                  🔒 Your data is private. Lawzy employees cannot access your case details.
                </p>
              </div>
              <div className="flex items-center justify-center gap-6 text-xs sm:text-sm text-gray-400">
                <span>Made for Solo Lawyers & Small Firms</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
    </>
  );
}
