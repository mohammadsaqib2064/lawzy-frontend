import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import api from '../utils/api';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [preferences, setPreferences] = useState({
    dateFormat: 'MM/DD/YYYY',
    emailNotifications: false,  // Default unchecked - user must enable manually
  });

  // Fetch user preferences when user is authenticated
  useEffect(() => {
    if (!user) {
      // Reset preferences when user logs out
      setPreferences({
        dateFormat: 'MM/DD/YYYY',
        emailNotifications: false,  // Default unchecked
      });
      return;
    }

    const fetchPreferences = async () => {
      // Wait a bit for user document to be created (especially after signup)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      try {
        const response = await api.users.getProfile();
        const userData = response.data?.profile || {};
        
        if (userData.preferences) {
          setPreferences({
            dateFormat: userData.preferences.dateFormat || 'MM/DD/YYYY',
            emailNotifications: userData.preferences.emailNotifications !== undefined 
              ? userData.preferences.emailNotifications 
              : false,  // Default unchecked
          });
        }
      } catch (error) {
        // Silently handle 404 errors for user profile (expected for new users)
        // Also handle silent errors marked by api.js
        // No need to log or show error - just use default preferences
        // Keep default preferences on error
        // Don't log anything - this is expected behavior for new users
      }
    };

    fetchPreferences();
  }, [user]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    preferences,
    setPreferences, // Allow updating preferences (e.g., from Settings page)
  };

  // Don't render children until we know the auth state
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

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

