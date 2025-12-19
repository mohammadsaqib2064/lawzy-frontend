import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../firebase';

export default function TopNav() {
  const { user } = useAuth();
  const [userData, setUserData] = useState({ fullName: '', email: '', profilePhoto: '' });
  
  // Fetch user data from Firestore
  useEffect(() => {
    if (!user) return;
    
    const userRef = doc(db, 'users', user.uid);
    const unsubscribe = onSnapshot(userRef, (docSnapshot) => {
      if (docSnapshot.exists()) {
        const data = docSnapshot.data();
        setUserData({
          fullName: data.fullName || '',
          email: data.email || user.email || '',
          profilePhoto: data.profilePhoto || '',
        });
      } else {
        // If document doesn't exist, use auth user data
        setUserData({
          fullName: '',
          email: user.email || '',
          profilePhoto: '',
        });
      }
    }, (error) => {
      console.error('Error fetching user data:', error);
      // Set default values on error
      setUserData({
        fullName: '',
        email: user?.email || '',
        profilePhoto: '',
      });
    });
    
    return () => unsubscribe();
  }, [user]);
  
  // Get initials from name
  const getInitials = (name) => {
    if (!name || name.trim() === '') return 'U';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };
  
  
  return (
    <header className="glass border-b border-white/20 sticky top-0 z-30 backdrop-blur-md">
      <div className="flex items-center justify-between px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-4">
        {/* Left side - can be used for breadcrumbs or page title */}
        <div className="flex-1 min-w-0">
          {/* Breadcrumbs or page title can go here */}
        </div>
        
        {/* Right side - User Profile (Static) */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 px-1 sm:px-1.5 md:px-2 py-0.5 sm:py-1 md:py-1.5">
            {userData.profilePhoto ? (
              <img 
                src={userData.profilePhoto} 
                alt="Profile" 
                className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full object-cover shadow-md flex-shrink-0"
              />
            ) : (
              <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full gradient-primary flex items-center justify-center text-white font-semibold text-[10px] sm:text-xs md:text-sm shadow-md flex-shrink-0">
                {getInitials(userData.fullName)}
              </div>
            )}
            <div className="hidden lg:block text-left min-w-0">
              <p className="text-xs sm:text-sm font-medium text-text-dark truncate max-w-[120px]">{userData.fullName || 'User'}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
