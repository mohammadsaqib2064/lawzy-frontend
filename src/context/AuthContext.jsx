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
    emailNotifications: false,
  });

  useEffect(() => {
    if (!user) {
      setPreferences({
        dateFormat: 'MM/DD/YYYY',
        emailNotifications: false,
      });
      return;
    }

    const fetchPreferences = async () => {
      try {
        const response = await api.users.getProfile();
        const userData = response.data?.profile || {};
        
        if (userData.preferences) {
          setPreferences({
            dateFormat: userData.preferences.dateFormat || 'MM/DD/YYYY',
            emailNotifications: userData.preferences.emailNotifications !== undefined 
              ? userData.preferences.emailNotifications 
              : false,
          });
        }
      } catch (error) {
        // Silently handle errors - keep default preferences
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
    setPreferences,
  };

  if (loading) {
    return null;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};