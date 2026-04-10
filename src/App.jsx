import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/ui/Toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import LandingSkeleton from './components/skeletons/LandingSkeleton';
import DashboardSkeleton from './components/skeletons/DashboardSkeleton';
import ClientsSkeleton from './components/skeletons/ClientsSkeleton';
import CasesSkeleton from './components/skeletons/CasesSkeleton';
import DocumentsSkeleton from './components/skeletons/DocumentsSkeleton';
import RemindersSkeleton from './components/skeletons/RemindersSkeleton';
import SettingsSkeleton from './components/skeletons/SettingsSkeleton';
import LoginSkeleton from './components/skeletons/LoginSkeleton';
import SignupSkeleton from './components/skeletons/SignupSkeleton';
import ForgotPasswordSkeleton from './components/skeletons/ForgotPasswordSkeleton';
import PricingSkeleton from './components/skeletons/PricingSkeleton';
import PrivacySkeleton from './components/skeletons/PrivacySkeleton';
import TermsSkeleton from './components/skeletons/TermsSkeleton';
import OwnershipStatementSkeleton from './components/skeletons/OwnershipStatementSkeleton';
import FeaturesSkeleton from './components/skeletons/FeaturesSkeleton';
import ContactSkeleton from './components/skeletons/ContactSkeleton';
import FeedbackSkeleton from './components/skeletons/FeedbackSkeleton';

// Lazy load all pages for code splitting
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Landing = lazy(() => import('./pages/Landing'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
// const RefundPolicy = lazy(() => import('./pages/RefundPolicy')); // Temporarily removed - will add back with Pricing page
const OwnershipStatement = lazy(() => import('./pages/OwnershipStatement'));
const Features = lazy(() => import('./pages/Features'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Clients = lazy(() => import('./pages/Clients'));
const Cases = lazy(() => import('./pages/Cases'));
const Documents = lazy(() => import('./pages/Documents'));
const Reminders = lazy(() => import('./pages/Reminders'));
const Settings = lazy(() => import('./pages/Settings'));
const Contact = lazy(() => import('./pages/Contact'));
const Feedback = lazy(() => import('./pages/Feedback'));

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Public routes */}
            <Route path="/" element={
              <Suspense fallback={<LandingSkeleton />}>
                <Landing />
              </Suspense>
            } />
            <Route path="/login" element={
              <Suspense fallback={<LoginSkeleton />}>
                <Login />
              </Suspense>
            } />
            <Route path="/signup" element={
              <Suspense fallback={<SignupSkeleton />}>
                <Signup />
              </Suspense>
            } />
            <Route path="/forgot-password" element={
              <Suspense fallback={<ForgotPasswordSkeleton />}>
                <ForgotPassword />
              </Suspense>
            } />
            <Route path="/pricing" element={
              <Suspense fallback={<PricingSkeleton />}>
                <Pricing />
              </Suspense>
            } />
            <Route path="/privacy" element={
              <Suspense fallback={<PrivacySkeleton />}>
                <Privacy />
              </Suspense>
            } />
            <Route path="/terms" element={
              <Suspense fallback={<TermsSkeleton />}>
                <Terms />
              </Suspense>
            } />
            {/* Refund Policy route temporarily removed - will add back with Pricing page */}
            {/* <Route path="/refund" element={
              <Suspense fallback={<PageLoader />}>
                <RefundPolicy />
              </Suspense>
            } /> */}
            <Route path="/ownership-statement" element={
              <Suspense fallback={<OwnershipStatementSkeleton />}>
                <OwnershipStatement />
              </Suspense>
            } />
            <Route path="/features" element={
              <Suspense fallback={<FeaturesSkeleton />}>
                <Features />
              </Suspense>
            } />
            <Route path="/contact" element={
               <Suspense fallback={<ContactSkeleton />}>
                 <Contact />
               </Suspense>
            } />
            
           
            {/* Protected routes */}
            <Route path="/*" element={
              <Layout>
                <Routes>
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <Suspense fallback={<DashboardSkeleton/>}>
                        <Dashboard />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/clients" element={
                    <ProtectedRoute>
                      <Suspense fallback={<ClientsSkeleton />}>
                        <Clients />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/cases" element={
                    <ProtectedRoute>
                      <Suspense fallback={<CasesSkeleton />}>
                        <Cases />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/documents" element={
                    <ProtectedRoute>
                      <Suspense fallback={<DocumentsSkeleton />}>
                        <Documents />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/reminders" element={
                    <ProtectedRoute>
                      <Suspense fallback={<RemindersSkeleton />}>
                        <Reminders />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/settings" element={
                    <ProtectedRoute>
                      <Suspense fallback={<SettingsSkeleton />}>
                        <Settings />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/feedback" element={
                    <ProtectedRoute>
                      <Suspense fallback={<FeedbackSkeleton />}>
                        <Feedback />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  {/* Fallback to avoid blank layout on unknown routes */}
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </Layout>
            } />
          </Routes>
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
