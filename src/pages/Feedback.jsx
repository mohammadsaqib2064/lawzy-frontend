import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Star, Heart, ThumbsUp } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import { useToast } from '../components/ui/Toast';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validateLength, LIMITS } from '../utils/validation';

export default function Feedback() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    rating: 0,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);

  // Auto-fill user data when component mounts
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.displayName || prev.name,
        email: user.email || prev.email,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Apply character limits
    let newValue = value;
    if (name === 'name' && value.length > LIMITS.NAME.max) {
      newValue = value.slice(0, LIMITS.NAME.max);
    } else if (name === 'email' && value.length > LIMITS.EMAIL.max) {
      newValue = value.slice(0, LIMITS.EMAIL.max);
    } else if (name === 'message' && value.length > 2000) {
      newValue = value.slice(0, 2000);
    }
    
    setFormData({ ...formData, [name]: newValue });
    
    // Clear error when user starts typing
    if (errors[name] && touched[name]) {
      const error = validateField(name, newValue);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'name':
        error = validateLength(value, LIMITS.NAME.min, LIMITS.NAME.max, 'Name');
        break;
      case 'email':
        error = validateEmail(value);
        if (!error && value.length > LIMITS.EMAIL.max) {
          error = `Email must be no more than ${LIMITS.EMAIL.max} characters`;
        }
        break;
      case 'message':
        if (!value.trim()) {
          error = 'Feedback message is required';
        } else if (value.trim().length < 10) {
          error = 'Feedback must be at least 10 characters';
        } else if (value.length > 2000) {
          error = 'Feedback must be no more than 2000 characters';
        }
        break;
      default:
        break;
    }
    return error;
  };

  const handleRatingClick = (rating) => {
    setFormData({ ...formData, rating });
    if (errors.rating) {
      setErrors({ ...errors, rating: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    newErrors.name = validateLength(formData.name, LIMITS.NAME.min, LIMITS.NAME.max, 'Name');
    newErrors.email = validateEmail(formData.email);
    if (!newErrors.email && formData.email.length > LIMITS.EMAIL.max) {
      newErrors.email = `Email must be no more than ${LIMITS.EMAIL.max} characters`;
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Feedback message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Feedback must be at least 10 characters';
    } else if (formData.message.length > 2000) {
      newErrors.message = 'Feedback must be no more than 2000 characters';
    }
    
    setErrors(newErrors);
    setTouched({ name: true, email: true, message: true });
    return !Object.values(newErrors).some(error => error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }

    setLoading(true);
    try {
      await api.auth.sendFeedback({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        rating: formData.rating || null,
      });
      showToast('Thank you for your feedback! We appreciate your input.', 'success');
      setFormData({ 
        name: user?.displayName || '', 
        email: user?.email || '', 
        message: '',
        rating: 0 
      });
      setErrors({});
      setTouched({});
    } catch (error) {
      console.error('Error sending feedback:', error);
      showToast(error.message || 'Failed to send feedback. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Feedback</h1>
          <p className="text-sm sm:text-base text-gray-600">Share your thoughts and help us improve Lawzy</p>
        </div>
      </div>

      {/* Feedback Form Card */}
      <Card className="p-4 sm:p-6 md:p-8">
        <div className="max-w-3xl mx-auto space-y-5 sm:space-y-6">
          {/* Professional Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-4 sm:mb-6"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#9333EA] shadow-xl mb-3 sm:mb-4">
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="currentColor" />
            </div>
            <h2 className="text-lg sm:text-xl font-heading font-semibold text-gray-900 mb-1 sm:mb-2">
              We Value Your Opinion
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto px-2">
              Your feedback helps us make Lawzy better for everyone. Share your experience, suggestions, or report any issues.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Rating Section - More Professional */}
            <div className="bg-gray-50 rounded-xl p-4 sm:p-5 md:p-6 border border-gray-200">
              <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4">
                How would you rate your experience?
                <span className="text-gray-500 font-normal ml-1 sm:ml-2">(Optional)</span>
              </label>
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleRatingClick(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="focus:outline-none focus:ring-2 focus:ring-primary-end focus:ring-offset-2 rounded-lg p-2 transition-all hover:scale-110 active:scale-95"
                    aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  >
                    <Star
                      size={28}
                      className={`sm:w-9 sm:h-9 transition-all ${
                        star <= (hoveredRating || formData.rating)
                          ? 'fill-yellow-400 text-yellow-400 scale-110'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {formData.rating > 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center mt-4 text-sm font-medium text-gray-700"
                >
                  {formData.rating === 5 && 'Excellent!'}
                  {formData.rating === 4 && 'Great!'}
                  {formData.rating === 3 && 'Good!'}
                  {formData.rating === 2 && 'Fair'}
                  {formData.rating === 1 && 'Needs Improvement'}
                </motion.p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Your Name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name ? errors.name : ''}
                required
                placeholder="Enter your full name"
                maxLength={LIMITS.NAME.max}
              />

              <Input
                label="Your Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email ? errors.email : ''}
                required
                placeholder="your.email@example.com"
                maxLength={LIMITS.EMAIL.max}
              />
            </div>

            <Textarea
              label="Your Feedback"
              name="message"
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.message ? errors.message : ''}
              required
              placeholder="Tell us what you think, what features you'd like to see, or report any issues. We read every message!"
              rows={8}
              maxLength={2000}
            />

            {/* Character Counter */}
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>Be as detailed as possible</span>
              <span>{formData.message.length} / 2000 characters</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 border-t border-gray-200">
              <Button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 min-w-[160px]"
                size="lg"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Submit Feedback
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Info Box - More Professional */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-lg p-5 mt-6"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                <ThumbsUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-blue-900 mb-1">
                  Your feedback matters
                </p>
                <p className="text-sm text-blue-800">
                  We read every submission and use your suggestions to enhance the platform. Thank you for helping us improve!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Card>
    </div>
  );
}

