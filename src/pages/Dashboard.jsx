import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { collection, onSnapshot } from 'firebase/firestore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { formatDateString } from '../utils/dateFormat';
import { 
  Users, 
  Briefcase, 
  FileText, 
  Calendar,
  TrendingUp,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function Dashboard() {
  const { user, preferences } = useAuth();
  const [stats, setStats] = useState([
    { label: 'Total Clients', value: '0', icon: Users, change: '0', trend: 'up', color: 'primary' },
    { label: 'Total Cases', value: '0', icon: Briefcase, change: '0', trend: 'up', color: 'accent' },
    { label: 'Documents', value: '0', icon: FileText, change: '0', trend: 'up', color: 'primary' },
    { label: 'Reminders', value: '0', icon: Calendar, change: '0', trend: 'up', color: 'accent' },
  ]);
  const [upcomingDeadlines, setUpcomingDeadlines] = useState([]);
  const [recentCases, setRecentCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    // Calculate stats from real-time collections (more accurate than userData.stats)
    let totalClients = 0;
    let totalCases = 0;
    let totalDocuments = 0;
    let totalReminders = 0;
    let totalTemplates = 0;  // Add this

    const updateStats = () => {
      setStats([
        { label: 'Total Clients', value: totalClients.toString(), icon: Users, change: '0', trend: 'up', color: 'primary' },
        { label: 'Total Cases', value: totalCases.toString(), icon: Briefcase, change: '0', trend: 'up', color: 'accent' },
        { label: 'Documents', value: totalDocuments.toString(), icon: FileText, change: '0', trend: 'up', color: 'primary' },
        { label: 'Reminders', value: totalReminders.toString(), icon: Calendar, change: '0', trend: 'up', color: 'accent' },
        { label: 'Templates', value: totalTemplates.toString(), icon: FileText, change: '0', trend: 'up', color: 'primary' },  // Add this
      ]);
    };

    // Fetch clients count
    const clientsRef = collection(db, 'users', user.uid, 'clients');
    const unsubscribeClients = onSnapshot(clientsRef, (snapshot) => {
      totalClients = snapshot.size;
      updateStats();
    }, (error) => {
      console.error('Error fetching clients:', error);
      totalClients = 0;
      updateStats();
    });

    // Fetch documents count
    const documentsRef = collection(db, 'users', user.uid, 'documents');
    const unsubscribeDocuments = onSnapshot(documentsRef, (snapshot) => {
      totalDocuments = snapshot.size;
      updateStats();
    }, (error) => {
      console.error('Error fetching documents:', error);
      totalDocuments = 0;
      updateStats();
    });

    // Fetch reminders count
    const remindersRef = collection(db, 'users', user.uid, 'reminders');
    const unsubscribeReminders = onSnapshot(remindersRef, (snapshot) => {
      totalReminders = snapshot.size;
      updateStats();
    }, (error) => {
      console.error('Error fetching reminders:', error);
      totalReminders = 0;
      updateStats();
    });

    // Fetch upcoming deadlines and recent cases
    const casesRef = collection(db, 'users', user.uid, 'cases');
    const unsubscribeCases = onSnapshot(casesRef, (snapshot) => {
      totalCases = snapshot.size;
      updateStats();
      const now = new Date();
      const allCases = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          // Map nextHearingDate to deadline for frontend display
          deadline: data.nextHearingDate || data.deadline || '',
        };
      });
      
      // Upcoming deadlines
      const upcoming = allCases
        .filter(c => c.deadline && new Date(c.deadline) >= now)
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
        .slice(0, 5)
        .map(c => {
          const deadlineDate = new Date(c.deadline);
          const diffTime = Math.abs(deadlineDate.getTime() - now.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          return {
            id: c.id,
            case: c.title,
            deadline: c.deadline,
            priority: c.priority || 'medium',
            daysLeft: diffDays
          };
        });
      setUpcomingDeadlines(upcoming);
      
      // Recent cases (sorted by createdAt, most recent first)
      const recent = allCases
        .sort((a, b) => {
          const aTime = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0);
          const bTime = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0);
          return bTime - aTime; // Most recent first
        })
        .slice(0, 5)
        .map(c => ({
          id: c.id,
          title: c.title,
          clientName: c.clientName || 'N/A',
          status: c.status || 'active',
          priority: c.priority || 'medium',
          createdAt: c.createdAt
        }));
      setRecentCases(recent);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching cases:', error);
      setLoading(false);
    });

    // Fetch templates count
    const templatesRef = collection(db, 'users', user.uid, 'templates');
    const unsubscribeTemplates = onSnapshot(templatesRef, (snapshot) => {
      totalTemplates = snapshot.size;
      updateStats();
    }, (error) => {
      console.error('Error fetching templates:', error);
      totalTemplates = 0;
      updateStats();
    });

    return () => {
      unsubscribeClients();
      unsubscribeDocuments();
      unsubscribeReminders();
      unsubscribeCases();
      unsubscribeTemplates();  // Add this
    };
  }, [user]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-end"></div>
          <p className="mt-2 text-sm text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Dashboard</h1>
          <p className="text-sm sm:text-base text-gray-600">Welcome back! Here's what's happening with your cases today.</p>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1 sm:mb-2 truncate">{stat.label}</p>
                    <p className="text-2xl sm:text-3xl font-bold text-text-dark mb-1 sm:mb-2">{stat.value}</p>
                    <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
                      <TrendingUp 
                        size={12} 
                        className={`sm:w-3.5 sm:h-3.5 flex-shrink-0 ${stat.trend === 'up' ? 'text-status-success' : 'text-status-error'}`}
                      />
                      <span className={`text-xs font-medium ${stat.trend === 'up' ? 'text-status-success' : 'text-status-error'}`}>
                        {stat.change}
                      </span>
                      <span className="text-xs text-gray-500 hidden sm:inline">vs last month</span>
                    </div>
                  </div>
                  <div className={`p-2 sm:p-3 rounded-xl flex-shrink-0 ${
                    stat.color === 'primary' ? 'bg-gradient-to-br from-primary-start/10 to-primary-end/10' : 
                    'bg-gradient-to-br from-accent-start/10 to-accent-end/10'
                  }`}>
                    <Icon size={20} className={`sm:w-6 sm:h-6 ${stat.color === 'primary' ? 'text-primary-end' : 'text-accent-start'}`} />
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {/* Upcoming Deadlines - Takes 2 columns */}
        <div className="lg:col-span-2">
          <Card gradientHeader headerTitle="Upcoming Deadlines">
            <div className="space-y-2 sm:space-y-3">
              {upcomingDeadlines.length === 0 ? (
                <div className="py-8 text-center">
                  <Calendar size={48} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-sm text-gray-500">No upcoming deadlines</p>
                  <p className="text-xs text-gray-400 mt-1">All your cases are up to date!</p>
                </div>
              ) : (
                upcomingDeadlines.map((deadline) => (
                <Link
                  key={deadline.id}
                  to="/cases"
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 p-3 sm:p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-1">
                      <p className="font-semibold text-sm sm:text-base text-text-dark group-hover:text-primary-end transition-colors truncate">
                        {deadline.case}
                      </p>
                      <Badge
                        variant={
                          deadline.priority === 'high' ? 'error' :
                          deadline.priority === 'medium' ? 'warning' : 'default'
                        }
                        className="self-start sm:self-center"
                      >
                        {deadline.priority}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={12} className="sm:w-3.5 sm:h-3.5" />
                        <span>{formatDateString(deadline.deadline, preferences.dateFormat)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={12} className="sm:w-3.5 sm:h-3.5" />
                        <span>{deadline.daysLeft} days left</span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px] text-gray-400 group-hover:text-primary-end transition-colors self-start sm:self-center" />
                </Link>
              ))
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Link
                to="/cases"
                className="text-xs sm:text-sm font-medium text-primary-end hover:underline flex items-center gap-1"
              >
                View all cases
                <ArrowRight size={12} className="sm:w-3.5 sm:h-3.5" />
              </Link>
            </div>
          </Card>
        </div>
        
        {/* Recent Cases - Takes 1 column */}
        <div>
          <Card gradientHeader headerTitle="Recent Cases">
            <div className="space-y-3 sm:space-y-4">
              {recentCases.length === 0 ? (
                <p className="text-xs sm:text-sm text-gray-500 text-center py-4">No cases yet</p>
              ) : (
                recentCases.map((caseItem) => (
                  <Link
                    key={caseItem.id}
                    to="/cases"
                    className="block pb-3 sm:pb-4 last:pb-0 border-b last:border-0 border-gray-100 hover:bg-gray-50 -mx-2 px-2 rounded transition-colors group"
                  >
                    <p className="text-xs sm:text-sm text-text-dark font-medium mb-1 group-hover:text-primary-end transition-colors truncate">
                      {caseItem.title}
                    </p>
                    <p className="text-xs text-gray-600 mb-2 truncate">Client: {caseItem.clientName}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant={caseItem.priority === 'high' ? 'error' : caseItem.priority === 'medium' ? 'warning' : 'default'}
                        className="text-xs"
                      >
                        {caseItem.priority}
                      </Badge>
                      <Badge
                        variant={caseItem.status === 'active' ? 'success' : caseItem.status === 'closed' ? 'default' : 'warning'}
                        className="text-xs"
                      >
                        {caseItem.status}
                      </Badge>
                    </div>
                  </Link>
                ))
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Link
                to="/cases"
                className="text-xs sm:text-sm font-medium text-primary-end hover:underline flex items-center gap-1"
              >
                View all cases
                <ArrowRight size={12} className="sm:w-3.5 sm:h-3.5" />
              </Link>
            </div>
          </Card>
        </div>
      </div>
      
      {/* Quick Actions */}
      <Card>
        <h2 className="text-base sm:text-lg md:text-xl font-heading font-semibold text-text-dark mb-3 sm:mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4">
          <Link to="/cases">
            <button className="w-full p-3 sm:p-4 rounded-xl bg-gradient-to-br from-primary-start to-primary-end text-white hover:shadow-lg transition-all duration-200 hover:scale-105">
              <Briefcase size={20} className="sm:w-6 sm:h-6 mb-1 sm:mb-2 mx-auto" />
              <p className="text-xs sm:text-sm font-medium">New Case</p>
            </button>
          </Link>
          <Link to="/clients">
            <button className="w-full p-3 sm:p-4 rounded-xl bg-gradient-to-br from-accent-start to-accent-end text-white hover:shadow-lg transition-all duration-200 hover:scale-105">
              <Users size={20} className="sm:w-6 sm:h-6 mb-1 sm:mb-2 mx-auto" />
              <p className="text-xs sm:text-sm font-medium">Add Client</p>
            </button>
          </Link>
          <Link to="/documents">
            <button className="w-full p-3 sm:p-4 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
              <FileText size={20} className="sm:w-6 sm:h-6 mb-1 sm:mb-2 mx-auto text-gray-700" />
              <p className="text-xs sm:text-sm font-medium text-gray-700">Upload Doc</p>
            </button>
          </Link>
          <Link to="/reminders">
            <button className="w-full p-3 sm:p-4 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
              <Calendar size={20} className="sm:w-6 sm:h-6 mb-1 sm:mb-2 mx-auto text-gray-700" />
              <p className="text-xs sm:text-sm font-medium text-gray-700">Set Reminder</p>
            </button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
