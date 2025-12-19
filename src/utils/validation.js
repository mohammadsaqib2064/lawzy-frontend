// Validation utility functions

export const validateEmail = (email) => {
  if (!email) {
    return 'Email is required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return '';
};

export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || value.trim() === '') {
    return `${fieldName} is required`;
  }
  return '';
};

export const validateMinLength = (value, minLength, fieldName = 'This field') => {
  if (value && value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters`;
  }
  return '';
};

export const validateMaxLength = (value, maxLength, fieldName = 'This field') => {
  if (value && value.length > maxLength) {
    return `${fieldName} must be no more than ${maxLength} characters`;
  }
  return '';
};

export const validateLength = (value, minLength, maxLength, fieldName = 'This field') => {
  if (!value || value.trim() === '') {
    return `${fieldName} is required`;
  }
  if (value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters`;
  }
  if (value.length > maxLength) {
    return `${fieldName} must be no more than ${maxLength} characters`;
  }
  return '';
};

export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  if (password.length > 100) {
    return 'Password must be no more than 100 characters';
  }
  
  // Strong password requirements
  if (!/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must contain at least one number';
  }
  if (!/[!@#$%^&*(),.?":{}|<>_+\-=\[\]\\;'/~`]/.test(password)) {
    return 'Password must contain at least one special character (!@#$%^&*)';
  }
  
  return '';
};

export const validatePasswordMatch = (password, confirmPassword) => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return '';
};

export const validatePhone = (phone) => {
  if (!phone) {
    return 'Phone number is required';
  }
  // Basic phone validation - allows various formats
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  if (!phoneRegex.test(phone)) {
    return 'Please enter a valid phone number';
  }
  if (phone.replace(/\D/g, '').length < 10) {
    return 'Phone number must contain at least 10 digits';
  }
  return '';
};

export const validateDate = (date, fieldName = 'Date') => {
  if (!date) {
    return `${fieldName} is required`;
  }
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (isNaN(selectedDate.getTime())) {
    return `Please enter a valid ${fieldName.toLowerCase()}`;
  }
  return '';
};

export const validateFutureDate = (date, fieldName = 'Date') => {
  const error = validateDate(date, fieldName);
  if (error) return error;
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (selectedDate < today) {
    return `${fieldName} must be today or in the future`;
  }
  return '';
};

export const validateTime = (time, fieldName = 'Time') => {
  if (!time) {
    return `${fieldName} is required`;
  }
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(time)) {
    return `Please enter a valid ${fieldName.toLowerCase()}`;
  }
  return '';
};

// Character limits
export const LIMITS = {
  NAME: { min: 2, max: 100 },
  EMAIL: { min: 5, max: 255 },
  PHONE: { min: 10, max: 20 },
  TITLE: { min: 3, max: 200 },
  DESCRIPTION: { min: 0, max: 1000 },
  NOTES: { min: 0, max: 5000 },
  PASSWORD: { min: 8, max: 100 },
};

