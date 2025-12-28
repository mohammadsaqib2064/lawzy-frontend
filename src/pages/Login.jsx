import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import Card from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { auth, db, googleProvider } from '../firebase';
import { validateEmail, LIMITS } from '../utils/validation';
import api from '../utils/api';

export default function Login() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'email':
        error = validateEmail(value);
        break;
      case 'password':
        // For login, only check if password is provided (not strong password validation)
        if (!value || value.trim() === '') {
          error = 'Password is required';
        }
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
    setFormData({ ...formData, [name]: value });
    
    // Clear error when user starts typing
    if (errors[name] && touched[name]) {
      const error = validateField(name, value);
      setErrors({ ...errors, [name]: error });
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    newErrors.email = validateEmail(formData.email);
    // For login, only check if password is provided (not strong password validation)
    if (!formData.password || formData.password.trim() === '') {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    setTouched({ email: true, password: true });
    
    return !newErrors.email && !newErrors.password;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      showToast('Login successful!', 'success');
      navigate('/dashboard');
    } catch (error) {
      let errorMessage = 'An error occurred during login. Please try again.';
      
      // Handle specific Firebase errors with professional messages
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email address. Please check your email or sign up.';
          setErrors({ ...errors, email: 'No account found with this email' });
          setTouched({ ...touched, email: true });
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password. Please try again or use "Forgot password?" to reset.';
          setErrors({ ...errors, password: 'Incorrect password' });
          setTouched({ ...touched, password: true });
          break;
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address. Please check your email and try again.';
          setErrors({ ...errors, email: 'Invalid email address' });
          setTouched({ ...touched, email: true });
          break;
        case 'auth/invalid-credential':
          errorMessage = 'Invalid email or password. Please check your credentials and try again.';
          setErrors({ ...errors, email: 'Invalid credentials', password: 'Invalid credentials' });
          setTouched({ ...touched, email: true, password: true });
          break;
        case 'auth/user-disabled':
          errorMessage = 'This account has been disabled. Please contact support for assistance.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed login attempts. Please try again later or reset your password.';
          break;
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your internet connection and try again.';
          break;
        case 'auth/operation-not-allowed':
          errorMessage = 'Email/password login is not enabled. Please contact support.';
          break;
        default:
          console.error('Login error:', error);
          // For unknown errors, provide a helpful generic message
          if (error.message) {
            errorMessage = `Login failed: ${error.message}`;
          }
      }
      
      showToast(errorMessage, 'error');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      if (!user.email || !user.uid) {
        throw new Error('Invalid user data received from Google');
      }
      
      // Sanitize user input to prevent XSS attacks
      const sanitizeString = (str, maxLength = 255) => {
        if (!str || typeof str !== 'string') return '';
        return str.trim().slice(0, maxLength).replace(/[<>\"']/g, '');
      };
      
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(user.email)) {
        throw new Error('Invalid email format from Google');
      }
      
      // Check if Firestore document exists
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);
      
      // Create user document if it doesn't exist (new user)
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
        
        // Send welcome email for new users
        api.auth.sendWelcomeEmail({
          email: user.email,
          fullName: sanitizeString(user.displayName || '', LIMITS.NAME.max)
        }).catch(error => {
          console.error('Failed to send welcome email:', error);
          // Don't show error to user - email sending is not critical
        });
        
        showToast('Account created successfully!', 'success');
      } else {
        // Existing user - just login
        showToast('Login successful!', 'success');
      }
      
      navigate('/dashboard');
    } catch (error) {
      let errorMessage = 'An error occurred during Google sign in. Please try again.';
      
      if (error.code === 'auth/popup-closed-by-user') {
        errorMessage = 'Sign in was cancelled. Please try again.';
      } else if (error.code === 'auth/popup-blocked') {
        errorMessage = 'Popup was blocked. Please allow popups and try again.';
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = 'Network error. Please check your connection and try again.';
      } else if (error.code === 'auth/unauthorized-domain') {
        errorMessage = 'This domain is not authorized. Please contact support.';
        console.error('Unauthorized domain attempt');
      } else if (error.code === 'auth/operation-not-allowed') {
        errorMessage = 'Google sign-in is not enabled. Please contact support.';
        console.error('Google provider not enabled');
      } else if (error.code === 'auth/account-exists-with-different-credential') {
        errorMessage = 'An account already exists with this email. Please use email/password login.';
      } else if (error.code === 'permission-denied') {
        errorMessage = 'Permission denied. Please check your Firestore rules.';
        console.error('Firestore permission error:', error);
      } else if (error.message && (error.message.includes('Invalid user data') || error.message.includes('Invalid email'))) {
        errorMessage = 'Validation failed. Please try again.';
        console.error('Invalid user data from Google', error.message);
      }
      
      console.error('Google sign in error:', {
        code: error.code,
        message: error.message?.substring(0, 100),
        timestamp: new Date().toISOString()
      });
      
      showToast(errorMessage, 'error');
    }
  };
  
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
            <p className="text-sm sm:text-base text-gray-600 font-medium">Login to your account</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6" noValidate>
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
              maxLength={255}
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
              maxLength={100}
            />
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div></div>
              <Link to="/forgot-password" className="text-xs sm:text-sm text-primary-end hover:underline font-medium">
                Forgot password?
              </Link>
            </div>
            
            <Button type="submit" className="w-full" size="lg">
              Login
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
            onClick={handleGoogleSignIn}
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
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary-end font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
