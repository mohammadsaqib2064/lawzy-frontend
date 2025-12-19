import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { sendPasswordResetEmail } from 'firebase/auth';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { auth } from '../firebase';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { validateEmail, LIMITS } from '../utils/validation';

export default function ForgotPassword() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  
  const validateField = (value) => {
    return validateEmail(value);
  };
  
  const handleBlur = () => {
    setTouched(true);
    const emailError = validateField(email);
    setError(emailError);
  };
  
  const handleChange = (e) => {
    const value = e.target.value;
    let newValue = value;
    
    // Apply character limits
    if (value.length > LIMITS.EMAIL.max) {
      newValue = value.slice(0, LIMITS.EMAIL.max);
    }
    
    setEmail(newValue);
    
    // Clear error when user starts typing
    if (error && touched) {
      const emailError = validateField(newValue);
      setError(emailError);
    }
  };
  
  const validateForm = () => {
    const emailError = validateField(email);
    setError(emailError);
    setTouched(true);
    
    return !emailError;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    
    setIsLoading(true);
    const trimmedEmail = email.trim();
    
    try {
      // Always attempt to send reset email
      // Firebase will handle if email doesn't exist (won't throw error for security)
      await sendPasswordResetEmail(auth, trimmedEmail);
      setIsSubmitted(true);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      let errorMessage = 'An error occurred. Please try again.';
      
      // Handle specific Firebase errors
      switch (error.code) {
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address. Please check your email and try again.';
          setError('Invalid email address');
          setTouched(true);
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many password reset requests. Please wait a few minutes before trying again.';
          break;
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your internet connection and try again.';
          break;
        case 'auth/quota-exceeded':
          errorMessage = 'Service temporarily unavailable. Please try again later.';
          break;
        case 'auth/operation-not-allowed':
          errorMessage = 'Password reset is not enabled. Please contact support.';
          break;
        default:
          console.error('Password reset error:', error);
      }
      
      showToast(errorMessage, 'error');
    }
  };
  
  const handleResend = () => {
    setIsSubmitted(false);
    setEmail('');
    setError('');
    setTouched(false);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-start via-primary-end to-accent-start p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="p-6 sm:p-8">
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold gradient-primary bg-clip-text text-transparent mb-2">
              Lawzy
            </h1>
            <h2 className="text-xl sm:text-2xl font-heading font-semibold text-text-dark mb-2">
              Forgot Password?
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              {isSubmitted 
                ? 'Check your email for password reset instructions'
                : 'Enter your email address and we\'ll send you a link to reset your password'}
            </p>
          </div>
          
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6" noValidate>
              <div className="space-y-1">
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched ? error : ''}
                  required
                  maxLength={LIMITS.EMAIL.max}
                  disabled={isLoading}
                />
                <p className="text-xs text-gray-500">
                  Enter the email address associated with your account
                </p>
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
              </Button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-4"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-status-success/10 rounded-full">
                  <CheckCircle2 size={32} className="text-status-success" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-text-dark">
                  Check Your Email
                </h3>
                <p className="text-sm text-gray-600">
                  If an account is registered with this email address, a password reset link has been sent to your inbox.
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Please check your email at <span className="font-medium text-text-dark">{email}</span> for the reset link.
                </p>
              </div>
              
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-left space-y-2">
                <p className="text-xs sm:text-sm font-medium text-blue-900">
                  What to do next:
                </p>
                <ul className="text-xs sm:text-sm text-blue-800 space-y-1 list-disc list-inside">
                  <li>Check your inbox for an email from Lawzy</li>
                  <li>Click the password reset link in the email</li>
                  <li>The link will expire in 1 hour</li>
                  <li>If you don't see it, check your spam folder</li>
                </ul>
              </div>
              
              <div className="pt-4 space-y-3">
                <p className="text-xs sm:text-sm text-gray-600">
                  Didn't receive the email?
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <button
                    onClick={handleResend}
                    className="text-xs sm:text-sm text-primary-end font-medium hover:underline"
                  >
                    Resend reset link
                  </button>
                  <span className="hidden sm:inline text-gray-400">•</span>
                  <Link
                    to="/login"
                    className="text-xs sm:text-sm text-primary-end font-medium hover:underline"
                  >
                    Back to login
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
          
          {!isSubmitted && (
            <>
              <div className="mt-6 text-center">
                <Link 
                  to="/login" 
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-primary-end hover:underline font-medium"
                >
                  <ArrowLeft size={14} className="sm:w-4 sm:h-4" />
                  Back to Login
                </Link>
              </div>
              
              <div className="mt-4 pt-6 border-t border-gray-200 text-center">
                <p className="text-xs sm:text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Link to="/signup" className="text-primary-end font-medium hover:underline">
                    Sign up
                  </Link>
                </p>
              </div>
            </>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
