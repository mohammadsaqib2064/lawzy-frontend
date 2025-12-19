import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  FileText, 
  Bell,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Settings,
  MessageSquare
} from 'lucide-react';
import { useState, useEffect } from 'react';

const navSections = [
  {
    title: 'Main',
    items: [
      { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    ]
  },
  {
    title: 'Management',
    items: [
      { path: '/clients', icon: Users, label: 'Clients' },
      { path: '/cases', icon: Briefcase, label: 'Cases' },
    ]
  },
  {
    title: 'Resources',
    items: [
      { path: '/documents', icon: FileText, label: 'Documents' },
      { path: '/reminders', icon: Bell, label: 'Reminders' },
    ]
  },
  {
    title: 'System',
    items: [
      { path: '/settings', icon: Settings, label: 'Settings' },
      { path: '/feedback', icon: MessageSquare, label: 'Feedback' },
    ]
  },
];

export default function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState({});
  const [screenSize, setScreenSize] = useState('mobile');
  const location = useLocation();
  
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        // Mobile: < md (768px)
        setScreenSize('mobile');
        setIsMobileOpen(false);
      } else if (width < 1280) {
        // Tablet: md to lg (768px - 1279px)
        setScreenSize('tablet');
        setIsMobileOpen(false);
      } else {
        // Desktop: xl+ (1280px+)
        setScreenSize('desktop');
        setIsMobileOpen(false);
      }
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  
  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (screenSize === 'mobile' && isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen, screenSize]);
  
  const toggleSection = (title) => {
    setCollapsedSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };
  
  const closeSidebar = () => {
    setIsMobileOpen(false);
  };
  
  const isMobile = screenSize === 'mobile';
  const isTablet = screenSize === 'tablet';
  const isDesktop = screenSize === 'desktop';
  
  // Sidebar width based on screen size
  const sidebarWidth = isTablet ? 'w-64' : 'w-72';
  
  return (
    <>
      {/* Mobile hamburger menu button - Only show when sidebar is closed */}
      {isMobile && !isMobileOpen && (
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden fixed top-4 left-4 z-50 p-2.5 glass rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
      )}
      
      {/* Mobile overlay backdrop */}
      <AnimatePresence>
        {isMobile && isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>
      
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isMobile ? (isMobileOpen ? 0 : '-100%') : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`
          fixed
          ${sidebarWidth}
          inset-y-0 left-0 z-40
          glass border-r border-white/20 shadow-xl
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo and Close Button */}
          <div className="px-4 md:px-6 py-4 md:py-5 border-b border-white/20 flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3 min-w-0">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg gradient-primary flex items-center justify-center shadow-lg flex-shrink-0">
                <span className="text-white font-heading font-bold text-base md:text-lg">L</span>
              </div>
              {!isTablet && (
                <div className="min-w-0">
                  <h1 className="text-lg md:text-xl font-heading font-bold text-text-dark truncate">
                    Lawzy
                  </h1>
                </div>
              )}
            </div>
            {/* Close button for mobile */}
            {isMobile && (
              <button
                onClick={closeSidebar}
                className="p-2 rounded-lg hover:bg-white/50 transition-colors flex-shrink-0 ml-2"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            )}
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 md:px-4 py-4 space-y-4 md:space-y-6">
            {navSections.map((section) => {
              const isCollapsed = collapsedSections[section.title];
              
              return (
                <div key={section.title}>
                  <button
                    onClick={() => toggleSection(section.title)}
                    className="w-full flex items-center justify-between px-2 md:px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700 transition-colors"
                  >
                    <span className={isTablet ? 'text-[10px] truncate' : ''}>{section.title}</span>
                    {isCollapsed ? (
                      <ChevronRight size={12} className="md:w-3.5 md:h-3.5 flex-shrink-0" />
                    ) : (
                      <ChevronDown size={12} className="md:w-3.5 md:h-3.5 flex-shrink-0" />
                    )}
                  </button>
                  
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 space-y-1"
                      >
                        {section.items.map((item) => {
                          const Icon = item.icon;
                          const isActive = location.pathname === item.path;
                          
                          return (
                            <NavLink
                              key={item.path}
                              to={item.path}
                              onClick={() => {
                                if (isMobile) {
                                  closeSidebar();
                                }
                              }}
                              className={({ isActive }) =>
                                `flex items-center gap-2 md:gap-3 px-2 md:px-3 py-2 md:py-2.5 rounded-lg transition-all duration-200 text-sm font-medium ${
                                  isActive
                                    ? 'gradient-primary text-white shadow-md'
                                    : 'text-gray-700 hover:bg-white/60'
                                }`
                              }
                            >
                              <Icon size={16} className={`md:w-[18px] md:h-[18px] flex-shrink-0 ${location.pathname === item.path ? 'text-white' : 'text-gray-600'}`} />
                              <span className={`truncate ${isTablet ? 'text-xs' : 'text-sm'}`}>{item.label}</span>
                            </NavLink>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>
          
          {/* Footer */}
          <div className="px-3 md:px-4 py-3 md:py-4 border-t border-white/20">
            <div className="px-2 md:px-3 py-2 text-xs text-gray-500">
              {!isTablet && (
                <>
                  <p className="font-medium">Version 1.0.0</p>
                  <p className="text-gray-400 mt-1">© 2024 Lawzy</p>
                </>
              )}
              {isTablet && (
                <p className="font-medium text-center truncate">v1.0.0</p>
              )}
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
