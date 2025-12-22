import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { updatePassword, reauthenticateWithCredential, EmailAuthProvider, signOut } from 'firebase/auth';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
import { Bell, Save, LogOut, AlertTriangle, Lock, Shield, Mail, Calendar, CheckCircle2 } from 'lucide-react';
import { validateEmail, validateLength, validatePhone, validatePassword, validatePasswordMatch, LIMITS } from '../utils/validation';

export default function Settings() {
  const { showToast } = useToast();
  const { user, preferences: authPreferences, setPreferences: setAuthPreferences } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  // Refs for caching to prevent infinite loops
  const userProfileCacheRef = useRef(null);
  const hasFetchedRef = useRef(false);
  
  // Profile Settings
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileTouched, setProfileTouched] = useState({});
  
  // Preferences - initialize from AuthContext
  const [preferences, setPreferences] = useState({
    dateFormat: authPreferences.dateFormat || 'MM/DD/YYYY',
    emailNotifications: authPreferences.emailNotifications || false,
  });
  
  // Sync preferences with AuthContext when it changes
  useEffect(() => {
    setPreferences({
      dateFormat: authPreferences.dateFormat || 'MM/DD/YYYY',
      emailNotifications: authPreferences.emailNotifications || false,
    });
  }, [authPreferences]);
  
  // Fetch user profile data (only name and phone, preferences come from AuthContext)
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    
    // Prevent duplicate fetches
    if (hasFetchedRef.current && userProfileCacheRef.current?.uid === user.uid) {
      setLoading(false);
      return;
    }
    
    const fetchUserProfile = async () => {
      try {
        const response = await api.users.getProfile();
        const userData = response.data?.profile || {};
        
        // Cache the profile data
        userProfileCacheRef.current = {
          uid: user.uid,
          fullName: userData.fullName || '',
          phone: userData.phone || '',
        };
        
        // Populate profile data from backend API (only name and phone)
        setProfileData(prev => ({
          ...prev,
          name: userData.fullName || '',
          email: userData.email || user?.email || '',
          phone: userData.phone || '',
        }));
        
        hasFetchedRef.current = true;
        setLoading(false);
      } catch (error) {
        console.error('Error fetching user profile:', error);
        // Set default values on error
        setProfileData(prev => ({
          ...prev,
          name: '',
          email: user?.email || '',
          phone: '',
        }));
        setLoading(false);
        // Don't show toast on initial load error to avoid spam
      }
    };
    
    fetchUserProfile();
  }, [user]);
  
  const validateProfileField = (name, value) => {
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
      case 'phone':
        // Phone is optional, only validate if provided
        if (value && value.trim() !== '') {
          error = validatePhone(value);
        }
        break;
      case 'currentPassword':
        if (profileData.newPassword && !value) {
          error = 'Current password is required to change password';
        }
        break;
      case 'newPassword':
        if (value) {
          error = validatePassword(value);
        }
        break;
      case 'confirmPassword':
        if (profileData.newPassword) {
          error = validatePasswordMatch(profileData.newPassword, value);
        }
        break;
      default:
        break;
    }
    return error;
  };
  
  const handleProfileBlur = useCallback((e) => {
    const { name, value } = e.target;
    setProfileTouched(prev => ({ ...prev, [name]: true }));
    const error = validateProfileField(name, value);
    setProfileErrors(prev => ({ ...prev, [name]: error }));
  }, []);
  
  const handleProfileChange = useCallback((e) => {
    const { name, value } = e.target;
    
    // Apply character limits
    let newValue = value;
    if (name === 'name' && value.length > LIMITS.NAME.max) {
      newValue = value.slice(0, LIMITS.NAME.max);
    } else if (name === 'email' && value.length > LIMITS.EMAIL.max) {
      newValue = value.slice(0, LIMITS.EMAIL.max);
    } else if (name === 'phone' && value.length > LIMITS.PHONE.max) {
      newValue = value.slice(0, LIMITS.PHONE.max);
    } else if ((name === 'currentPassword' || name === 'newPassword' || name === 'confirmPassword') && value.length > LIMITS.PASSWORD.max) {
      newValue = value.slice(0, LIMITS.PASSWORD.max);
    }
    
    setProfileData(prev => {
      const updated = { ...prev, [name]: newValue };
      
      // Clear error when user starts typing
      if (profileErrors[name] && profileTouched[name]) {
        const error = validateProfileField(name, newValue);
        setProfileErrors(prevErrors => ({ ...prevErrors, [name]: error }));
      }
      
      // Re-validate confirm password when new password changes
      if (name === 'newPassword' && profileTouched.confirmPassword) {
        const confirmError = validatePasswordMatch(newValue, updated.confirmPassword);
        setProfileErrors(prevErrors => ({ ...prevErrors, confirmPassword: confirmError }));
      }
      
      return updated;
    });
  }, [profileErrors, profileTouched]);
  
  const validateProfileForm = () => {
    const newErrors = {};
    newErrors.name = validateLength(profileData.name, LIMITS.NAME.min, LIMITS.NAME.max, 'Full name');
    newErrors.email = validateEmail(profileData.email);
    if (!newErrors.email && profileData.email.length > LIMITS.EMAIL.max) {
      newErrors.email = `Email must be no more than ${LIMITS.EMAIL.max} characters`;
    }
    // Phone is optional, only validate if provided
    if (profileData.phone && profileData.phone.trim() !== '') {
      newErrors.phone = validatePhone(profileData.phone);
    }
    
    // Password validation only if new password is provided
    if (profileData.newPassword) {
      if (!profileData.currentPassword) {
        newErrors.currentPassword = 'Current password is required to change password';
      }
      newErrors.newPassword = validatePassword(profileData.newPassword);
      newErrors.confirmPassword = validatePasswordMatch(profileData.newPassword, profileData.confirmPassword);
    }
    
    setProfileErrors(newErrors);
    setProfileTouched({ name: true, email: true, phone: true, currentPassword: true, newPassword: true, confirmPassword: true });
    
    return !Object.values(newErrors).some(error => error);
  };
  
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateProfileForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    if (!user) {
      showToast('User not authenticated', 'error');
      return;
    }
    
    try {
      const updates = {
        fullName: profileData.name.trim(),
        phone: profileData.phone.trim() || '',
      };
      
      // Note: Email is managed by Firebase Auth, not Firestore directly
      // We keep it in sync but don't update it here
      
      // Handle password change first if new password is provided
      if (profileData.newPassword) {
        try {
          if (!auth.currentUser || !user?.email) {
            showToast('User not authenticated', 'error');
            return;
          }
          
          // Re-authenticate user
          const credential = EmailAuthProvider.credential(
            user.email,
            profileData.currentPassword
          );
          await reauthenticateWithCredential(auth.currentUser, credential);
          
          // Update password
          await updatePassword(auth.currentUser, profileData.newPassword);
          showToast('Password updated successfully', 'success');
        } catch (passwordError) {
          console.error('Error updating password:', passwordError);
          let errorMessage = 'Error updating password';
          if (passwordError.code === 'auth/wrong-password' || passwordError.code === 'auth/invalid-credential') {
            errorMessage = 'Current password is incorrect';
          } else if (passwordError.code === 'auth/weak-password') {
            errorMessage = 'New password is too weak';
          } else if (passwordError.code === 'auth/requires-recent-login') {
            errorMessage = 'Please log out and log in again to change your password';
          } else if (passwordError.message) {
            errorMessage = passwordError.message;
          }
          showToast(errorMessage, 'error');
          return; // Don't update profile if password update failed
        }
      }
      
      // Update Firestore via backend API (only if password update succeeded or no password change)
      await api.users.updateProfile(updates);
      
      // Update cache
      userProfileCacheRef.current = {
        uid: user.uid,
        fullName: updates.fullName,
        phone: updates.phone || '',
      };
      
      showToast('Profile updated successfully', 'success');
      // Clear password fields after successful update
      setProfileData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
      setProfileErrors({});
      setProfileTouched({});
    } catch (error) {
      console.error('Error updating profile:', error);
      let errorMessage = 'Error updating profile';
      if (error.message) {
        errorMessage = error.message;
      }
      showToast(errorMessage, 'error');
    }
  };
  
  const handlePreferencesSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      showToast('User not authenticated', 'error');
      return;
    }
    
    try {
      // Update preferences via backend API
      await api.users.updateProfile({
        preferences: {
          dateFormat: preferences.dateFormat,
          emailNotifications: preferences.emailNotifications,
        }
      });
      
      // Update AuthContext preferences immediately so changes reflect across the app
      setAuthPreferences({
        dateFormat: preferences.dateFormat,
        emailNotifications: preferences.emailNotifications,
      });
      
      showToast('Preferences saved successfully', 'success');
    } catch (error) {
      console.error('Error saving preferences:', error);
      let errorMessage = 'Error saving preferences';
      if (error.message) {
        errorMessage = error.message;
      }
      showToast(errorMessage, 'error');
    }
  };
  
  const handleLogout = async () => {
    try {
      await signOut(auth);
      showToast('Logged out successfully', 'success');
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
      showToast('Error logging out', 'error');
    }
  };
  
  // Password strength indicator - memoized
  const passwordStrength = useMemo(() => {
    const password = profileData.newPassword;
    if (!password) return { strength: 0, label: '', color: '' };
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;
    
    if (strength <= 2) return { strength, label: 'Weak', color: 'text-status-error' };
    if (strength <= 3) return { strength, label: 'Fair', color: 'text-yellow-600' };
    if (strength <= 4) return { strength, label: 'Good', color: 'text-blue-600' };
    return { strength, label: 'Strong', color: 'text-status-success' };
  }, [profileData.newPassword]);
  
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-end"></div>
          <p className="mt-2 text-sm text-gray-600">Loading settings...</p>
        </div>
      </div>
    );
  }
  

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1 sm:mb-2">Settings</h1>
        <p className="text-sm sm:text-base text-gray-600">Manage your account settings and preferences</p>
      </div>
      
      {/* Profile Settings */}
      <Card gradientHeader headerTitle="Profile Information">
        <form onSubmit={handleProfileSubmit} className="space-y-6" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Full Name"
              name="name"
              value={profileData.name}
              onChange={handleProfileChange}
              onBlur={handleProfileBlur}
              error={profileTouched.name ? profileErrors.name : ''}
              required
              maxLength={LIMITS.NAME.max}
              placeholder="Enter your full name"
            />
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleProfileChange}
              onBlur={handleProfileBlur}
              error={profileTouched.email ? profileErrors.email : ''}
              required
              maxLength={LIMITS.EMAIL.max}
              disabled
              className="bg-gray-50 cursor-not-allowed"
            />
            <Input
              label="Phone Number"
              type="tel"
              name="phone"
              value={profileData.phone}
              onChange={handleProfileChange}
              onBlur={handleProfileBlur}
              error={profileTouched.phone ? profileErrors.phone : ''}
              placeholder="Enter phone number (optional)"
              maxLength={LIMITS.PHONE.max}
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button type="submit" className="flex items-center justify-center gap-2 w-full sm:w-auto">
              <Save size={18} />
              Save Changes
            </Button>
          </div>
        </form>
      </Card>

      {/* Security Settings - Change Password */}
      <Card gradientHeader headerTitle="Security Settings">
        <div className="space-y-6">
          <div className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex-shrink-0 mt-0.5">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-text-dark mb-1">Password Security</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Keep your account secure by using a strong, unique password.
              </p>
            </div>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-5" noValidate>
            <div className="space-y-5">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text-dark mb-3">
                  <Lock className="w-4 h-4 text-gray-600 flex-shrink-0" />
                  Change Password
                </label>
                <p className="text-xs sm:text-sm text-gray-600 mb-4 ml-0 sm:ml-6">
                  Leave fields blank if you don't want to change your password
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 ml-0 sm:ml-6">
                <PasswordInput
                  label="Current Password"
                  name="currentPassword"
                  value={profileData.currentPassword}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                  error={profileTouched.currentPassword ? profileErrors.currentPassword : ''}
                  placeholder="Enter your current password"
                  maxLength={LIMITS.PASSWORD.max}
                />
                <div></div>
                <PasswordInput
                  label="New Password"
                  name="newPassword"
                  value={profileData.newPassword}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                  error={profileTouched.newPassword ? profileErrors.newPassword : ''}
                  placeholder="Enter your new password"
                  maxLength={LIMITS.PASSWORD.max}
                />
                <PasswordInput
                  label="Confirm New Password"
                  name="confirmPassword"
                  value={profileData.confirmPassword}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                  error={profileTouched.confirmPassword ? profileErrors.confirmPassword : ''}
                  placeholder="Confirm your new password"
                  maxLength={LIMITS.PASSWORD.max}
                />
              </div>

              {/* Password Strength Indicator */}
              {profileData.newPassword && (
                <div className="ml-0 sm:ml-6 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Password Strength:</span>
                    <span className={`font-medium ${passwordStrength.color}`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        passwordStrength.strength <= 2
                          ? 'bg-status-error'
                          : passwordStrength.strength <= 3
                          ? 'bg-yellow-500'
                          : passwordStrength.strength <= 4
                          ? 'bg-blue-500'
                          : 'bg-status-success'
                      }`}
                      style={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      {profileData.newPassword.length >= 8 ? (
                        <CheckCircle2 className="w-4 h-4 text-status-success" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                      )}
                      <span>At least 8 characters</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {/[a-z]/.test(profileData.newPassword) && /[A-Z]/.test(profileData.newPassword) ? (
                        <CheckCircle2 className="w-4 h-4 text-status-success" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                      )}
                      <span>Uppercase and lowercase</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {/\d/.test(profileData.newPassword) ? (
                        <CheckCircle2 className="w-4 h-4 text-status-success" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                      )}
                      <span>At least one number</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {/[^a-zA-Z\d]/.test(profileData.newPassword) ? (
                        <CheckCircle2 className="w-4 h-4 text-status-success" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                      )}
                      <span>At least one special character</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2 ml-0 sm:ml-6">
              <Button type="submit" className="flex items-center justify-center gap-2 w-full sm:w-auto">
                <Lock size={18} />
                Update Password
              </Button>
            </div>
          </form>
        </div>
      </Card>
      
      {/* Preferences */}
      <Card gradientHeader headerTitle="Preferences">
        <form onSubmit={handlePreferencesSubmit} className="space-y-6">
          {/* Date Format Settings */}
          <div>
            <h3 className="text-lg font-semibold text-text-dark mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-600" />
              Display Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-text-dark mb-2">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  Date Format
                </label>
                <Select
                  value={preferences.dateFormat}
                  onChange={(e) => setPreferences({ ...preferences, dateFormat: e.target.value })}
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY (US Standard)</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY (International)</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD (ISO Format)</option>
                </Select>
                <p className="text-xs text-gray-500 mt-1">How dates are displayed in documents and cases</p>
              </div>
            </div>
          </div>
          
          {/* Notification Settings */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-text-dark mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-gray-600" />
              Email Notifications
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                    <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-text-dark">Email Reminders</p>
                    <p className="text-sm text-gray-500">Receive email notifications for reminders, deadlines, court dates, and important case updates</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications}
                  onChange={(e) => setPreferences({ ...preferences, emailNotifications: e.target.checked })}
                  className="w-5 h-5 rounded border-gray-300 accent-primary-end focus:ring-2 focus:ring-primary-end focus:ring-offset-2 cursor-pointer"
                  style={{ accentColor: '#9333EA' }}
                />
              </label>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button type="submit" className="flex items-center justify-center gap-2 w-full sm:w-auto">
              <Save size={18} />
              Save Preferences
            </Button>
          </div>
        </form>
      </Card>
      
      {/* Account Actions */}
      <Card>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-text-dark mb-2">Account Actions</h3>
            <p className="text-sm text-gray-600">Manage your account session and security</p>
          </div>
          <div className="pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowLogoutModal(true)}
              className="flex items-center justify-center gap-2 w-full sm:w-auto text-status-error border-status-error hover:bg-status-error hover:text-white transition-all"
            >
              <LogOut size={18} />
              Logout
            </Button>
          </div>
        </div>
      </Card>
      
      {/* Logout Confirmation Modal */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Confirm Log Out"
        size="sm"
      >
        <div className="space-y-5">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-status-error/10 flex items-center justify-center">
              <AlertTriangle size={24} className="text-status-error" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-text-dark mb-2">Are you sure you want to log out?</h3>
              <p className="text-sm text-gray-600">
                You will need to log in again to access your account. Any unsaved changes will be lost.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="button"
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center gap-2 bg-status-error hover:bg-status-error/90 text-white"
            >
              <LogOut size={18} />
              Yes, Log Out
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowLogoutModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

