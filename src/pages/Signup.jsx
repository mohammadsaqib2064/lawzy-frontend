import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import Card from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { auth, db, googleProvider } from '../firebase';
import { validateEmail, validatePassword, validatePasswordMatch, validateLength, LIMITS } from '../utils/validation';
import api from '../utils/api';
import { X } from 'lucide-react';

export default function Signup() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false); // Add separate state
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [modalType, setModalType] = useState('terms');
  
  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'name':
        error = validateLength(value, LIMITS.NAME.min, LIMITS.NAME.max, 'Full name');
        break;
      case 'email':
        error = validateEmail(value);
        if (!error && value.length > LIMITS.EMAIL.max) {
          error = `Email must be no more than ${LIMITS.EMAIL.max} characters`;
        }
        break;
      case 'password':
        error = validatePassword(value);
        break;
      case 'confirmPassword':
        error = validatePasswordMatch(formData.password, value);
        break;
      default:
        break;
    }
    return error;
  };
  
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Apply character limits
    let newValue = value;
    if (name === 'name' && value.length > LIMITS.NAME.max) {
      newValue = value.slice(0, LIMITS.NAME.max);
    } else if (name === 'email' && value.length > LIMITS.EMAIL.max) {
      newValue = value.slice(0, LIMITS.EMAIL.max);
    } else if ((name === 'password' || name === 'confirmPassword') && value.length > LIMITS.PASSWORD.max) {
      newValue = value.slice(0, LIMITS.PASSWORD.max);
    }
    
    setFormData({ ...formData, [name]: newValue });
    
    // Clear error when user starts typing
    if (errors[name] && touched[name]) {
      const error = validateField(name, newValue);
      setErrors({ ...errors, [name]: error });
    }
    
    // Re-validate confirm password when password changes
    if (name === 'password' && touched.confirmPassword) {
      const confirmError = validatePasswordMatch(newValue, formData.confirmPassword);
      setErrors({ ...errors, confirmPassword: confirmError });
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    newErrors.name = validateLength(formData.name, LIMITS.NAME.min, LIMITS.NAME.max, 'Full name');
    newErrors.email = validateEmail(formData.email);
    if (!newErrors.email && formData.email.length > LIMITS.EMAIL.max) {
      newErrors.email = `Email must be no more than ${LIMITS.EMAIL.max} characters`;
    }
    newErrors.password = validatePassword(formData.password);
    newErrors.confirmPassword = validatePasswordMatch(formData.password, formData.confirmPassword);
    
    setErrors(newErrors);
    setTouched({ name: true, email: true, password: true, confirmPassword: true });
    
    // Check if user agreed to BOTH terms and privacy
    if (!agreedToTerms) {
      showToast('Please agree to Terms of Service', 'error');
      return false;
    }
    if (!agreedToPrivacy) {
      showToast('Please agree to Privacy Policy', 'error');
      return false;
    }
    
    return !Object.values(newErrors).some(error => error);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    try {
      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      
      const user = userCredential.user;
      
      const userData = {
        fullName: formData.name,
        email: formData.email,
        phone: "",
        stats: {
          totalClients: 0,
          totalCases: 0,
          totalDocuments: 0,
          totalReminders: 0,
          totalTemplates: 0
        },
        preferences: {
          dateFormat: "MM/DD/YYYY",
          emailNotifications: false
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      await setDoc(doc(db, 'users', user.uid), userData);
      
      api.auth.sendWelcomeEmail({
        email: formData.email,
        fullName: formData.name
      }).catch(error => {
        console.error('Failed to send welcome email:', error);
      });
      
      showToast('Account created successfully!', 'success');
      navigate('/dashboard');
    } catch (error) {
      let errorMessage = 'An error occurred during signup. Please try again.';
      
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'This email is already registered. Please sign in instead.';
          setErrors({ ...errors, email: 'This email is already in use' });
          setTouched({ ...touched, email: true });
          break;
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address. Please check your email.';
          setErrors({ ...errors, email: 'Invalid email address' });
          setTouched({ ...touched, email: true });
          break;
        case 'auth/weak-password':
          errorMessage = 'Password is too weak. Please use a stronger password.';
          setErrors({ ...errors, password: 'Password is too weak' });
          setTouched({ ...touched, password: true });
          break;
        case 'auth/operation-not-allowed':
          errorMessage = 'Email/password accounts are not enabled. Please contact support.';
          break;
        case 'permission-denied':
          errorMessage = 'Permission denied. Please check your Firestore rules.';
          console.error('Firestore permission error:', error);
          break;
        default:
          console.error('Signup error:', error);
      }
      
      showToast(errorMessage, 'error');
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      if (!user.email || !user.uid) {
        throw new Error('Invalid user data received from Google');
      }
      
      const sanitizeString = (str, maxLength = 255) => {
        if (!str || typeof str !== 'string') return '';
        return str.trim().slice(0, maxLength).replace(/[<>\"']/g, '');
      };
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(user.email)) {
        throw new Error('Invalid email format from Google');
      }
      
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (!userDoc.exists()) {
        const userData = {
          fullName: sanitizeString(user.displayName || '', LIMITS.NAME.max),
          email: user.email.toLowerCase().trim(),
          phone: "",
          stats: {
            totalClients: 0,
            totalCases: 0,
            totalDocuments: 0,
            totalReminders: 0,
            totalTemplates: 0
          },
          preferences: {
            dateFormat: "MM/DD/YYYY",
            emailNotifications: false
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          authProvider: 'google'
        };
        
        await setDoc(userDocRef, userData);
        
        api.auth.sendWelcomeEmail({
          email: user.email,
          fullName: sanitizeString(user.displayName || '', LIMITS.NAME.max)
        }).catch(error => {
          console.error('Failed to send welcome email:', error);
        });
        
        showToast('Account created successfully!', 'success');
      } else {
        showToast('Login successful!', 'success');
      }
      
      navigate('/dashboard');
    } catch (error) {
      let errorMessage = 'An error occurred during Google sign up. Please try again.';
      
      if (error.code === 'auth/popup-closed-by-user') {
        errorMessage = 'Sign up was cancelled. Please try again.';
      } else if (error.code === 'auth/popup-blocked') {
        errorMessage = 'Popup was blocked. Please allow popups and try again.';
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = 'Network error. Please check your connection and try again.';
      } else if (error.code === 'auth/account-exists-with-different-credential') {
        errorMessage = 'An account already exists with this email. Please sign in instead.';
      } else if (error.code === 'auth/unauthorized-domain') {
        errorMessage = 'This domain is not authorized. Please contact support.';
        console.error('Unauthorized domain attempt');
      } else if (error.code === 'auth/operation-not-allowed') {
        errorMessage = 'Google sign-in is not enabled. Please contact support.';
        console.error('Google provider not enabled');
      } else if (error.code === 'permission-denied') {
        errorMessage = 'Permission denied. Please check your Firestore rules.';
        console.error('Firestore permission error:', error);
      } else if (error.message && (error.message.includes('Invalid user data') || error.message.includes('Invalid email'))) {
        errorMessage = 'Validation failed. Please try again.';
        console.error('Invalid user data from Google', error.message);
      }
      
      console.error('Google sign up error:', {
        code: error.code,
        message: error.message?.substring(0, 100),
        timestamp: new Date().toISOString()
      });
      
      showToast(errorMessage, 'error');
    }
  };

  const handleAgreeTerms = () => {
    setAgreedToTerms(true);
    setShowTermsModal(false);
    showToast('Terms of Service accepted', 'success');
  };

  const handleAgreePrivacy = () => {
    setAgreedToPrivacy(true);
    setShowPrivacyModal(false);
    showToast('Privacy Policy accepted', 'success');
  };

  // Terms Content with proper legal terms
  const TermsContent = () => (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h3>
        <p>By using Lawzy, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our service.</p>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">2. Acceptable Use - PROHIBITED ACTIVITIES</h3>
        <p className="font-semibold text-red-600 mb-2">You agree NOT to use Lawzy for any illegal or unauthorized purpose. Specifically, you must NOT:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Use the service for any illegal activities, including but not limited to money laundering, fraud, or tax evasion</li>
          <li>Store, transmit, or process any content that violates applicable laws or regulations</li>
          <li>Use the service to facilitate any criminal activity or violation of legal professional ethics</li>
          <li>Violate any local, state, national, or international laws</li>
          <li>Transmit any viruses, malware, or harmful code</li>
          <li>Attempt to gain unauthorized access to the service or other users' accounts</li>
          <li>Interfere with or disrupt the service or servers</li>
          <li>Use the service to store or transmit illegal content, including content related to illegal activities</li>
          <li>Violate attorney-client privilege or confidentiality requirements</li>
          <li>Use automated systems to access the service without authorization</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">3. User Responsibilities</h3>
        <p>You are responsible for:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Maintaining the confidentiality of your account credentials</li>
          <li>All activities that occur under your account</li>
          <li>Providing accurate and complete information</li>
          <li>Complying with all applicable laws and regulations</li>
          <li>Notifying us immediately of any unauthorized use</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">4. Consequences of Violation</h3>
        <p>Violation of these terms may result in immediate termination of your account and legal action. We reserve the right to report illegal activities to appropriate authorities.</p>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
        <p className="text-sm font-semibold text-yellow-800">
          ⚠️ By agreeing, you confirm that you will use Lawzy only for legal purposes and in compliance with all applicable laws and professional ethics.
        </p>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        For complete terms, visit our <Link to="/terms" className="text-[#9333EA] underline">full Terms of Service page</Link>.
      </p>
    </div>
  );

  // Privacy Content
  const PrivacyContent = () => (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">1. Information We Collect</h3>
        <p>We collect information necessary to provide our services, including account information, client data, case information, documents, and usage data.</p>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">2. How We Use Your Information</h3>
        <p>We use your information to:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Provide and maintain the Lawzy service</li>
          <li>Send email notifications for reminders and important updates</li>
          <li>Process your requests and manage your account</li>
          <li>Improve our service and ensure security</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">3. Data Security</h3>
        <p>Your data is encrypted and stored securely. We implement multiple layers of protection including encryption, authentication, access controls, and regular security audits.</p>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">4. Your Rights</h3>
        <p>You have the right to access, update, or delete your data at any time. You can request data deletion by contacting us.</p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-4">
        <p className="text-sm font-semibold text-blue-800">
          🔒 Your privacy is important to us. We do not share your information with third parties except as necessary to provide our services.
        </p>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        For complete privacy policy, visit our <Link to="/privacy" className="text-[#9333EA] underline">full Privacy Policy page</Link>.
      </p>
    </div>
  );
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="p-6 sm:p-8 shadow-xl border border-gray-100">
          <div className="text-center mb-6 sm:mb-8">
            {/* Logo */}
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center shadow-lg">
                <span className="text-white font-heading font-bold text-xl sm:text-2xl">L</span>
              </div>
            </div>
            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 mb-2">
              Lawzy
            </h1>
            <p className="text-sm sm:text-base text-gray-600 font-medium">Create your account</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6" noValidate>
            <Input
              label="Full Name"
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.name ? errors.name : ''}
              required
              maxLength={LIMITS.NAME.max}
            />
            
            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email ? errors.email : ''}
              required
              maxLength={LIMITS.EMAIL.max}
            />
            
            <PasswordInput
              label="Password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password ? errors.password : ''}
              required
              maxLength={LIMITS.PASSWORD.max}
            />
            
            <PasswordInput
              label="Confirm Password"
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.confirmPassword ? errors.confirmPassword : ''}
              required
              maxLength={LIMITS.PASSWORD.max}
            />
            
            {/* Separate checkboxes for Terms and Privacy */}
            <div className="space-y-3">
              <label className="flex items-start cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={agreedToTerms}
                  onChange={(e) => {
                    setAgreedToTerms(e.target.checked);
                  }}
                  className="mt-1 rounded border-gray-300 text-primary-end focus:ring-primary-end cursor-pointer" 
                />
                <span className="ml-2 text-xs sm:text-sm text-gray-600">
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setModalType('terms');
                      setShowTermsModal(true);
                    }}
                    className="text-[#9333EA] hover:text-[#4F46E5] font-medium underline"
                  >
                    Terms of Service
                  </button>
                </span>
              </label>

              <label className="flex items-start cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={agreedToPrivacy}
                  onChange={(e) => {
                    setAgreedToPrivacy(e.target.checked);
                  }}
                  className="mt-1 rounded border-gray-300 text-primary-end focus:ring-primary-end cursor-pointer" 
                />
                <span className="ml-2 text-xs sm:text-sm text-gray-600">
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setModalType('privacy');
                      setShowPrivacyModal(true);
                    }}
                    className="text-[#9333EA] hover:text-[#4F46E5] font-medium underline"
                  >
                    Privacy Policy
                  </button>
                </span>
              </label>
            </div>
            
            <Button type="submit" className="w-full" size="lg">
              Create Account
            </Button>
          </form>

          <div className="relative my-6 flex items-center">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary-end/50 to-primary-end/50"></div>
            <span className="px-4 text-sm font-medium bg-gradient-to-r from-primary-start to-primary-end bg-clip-text text-transparent">
              Or continue with
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary-end/50 via-primary-end/50 to-transparent"></div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="w-full bg-white text-gray-700 border border-gray-300 rounded-lg px-4 py-3 sm:px-6 sm:py-3.5 flex items-center justify-center gap-3 font-medium text-sm sm:text-base shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
          >
            <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>
          
          <p className="mt-6 text-center text-xs sm:text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-end font-medium hover:underline">
              Login
            </Link>
          </p>
        </Card>
      </motion.div>

      {/* Terms Modal */}
      <AnimatePresence>
        {showTermsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowTermsModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">Terms of Service</h2>
                <button
                  onClick={() => setShowTermsModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={24} className="text-gray-500" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto flex-1">
                <TermsContent />
              </div>
              <div className="p-6 border-t border-gray-200 flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowTermsModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAgreeTerms}
                  className="flex-1 bg-gradient-to-r from-[#4F46E5] to-[#9333EA]"
                >
                  I Agree
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy Modal */}
      <AnimatePresence>
        {showPrivacyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowPrivacyModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">Privacy Policy</h2>
                <button
                  onClick={() => setShowPrivacyModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={24} className="text-gray-500" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto flex-1">
                <PrivacyContent />
              </div>
              <div className="p-6 border-t border-gray-200 flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowPrivacyModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAgreePrivacy}
                  className="flex-1 bg-gradient-to-r from-[#4F46E5] to-[#9333EA]"
                >
                  I Agree
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
