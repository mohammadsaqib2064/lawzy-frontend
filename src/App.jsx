import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/ui/Toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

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

// Page loader component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-end"></div>
      <p className="mt-2 text-sm text-gray-600">Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Public routes */}
            <Route path="/" element={
              <Suspense fallback={<PageLoader />}>
                <Landing />
              </Suspense>
            } />
            <Route path="/login" element={
              <Suspense fallback={<PageLoader />}>
                <Login />
              </Suspense>
            } />
            <Route path="/signup" element={
              <Suspense fallback={<PageLoader />}>
                <Signup />
              </Suspense>
            } />
            <Route path="/forgot-password" element={
              <Suspense fallback={<PageLoader />}>
                <ForgotPassword />
              </Suspense>
            } />
            <Route path="/pricing" element={
              <Suspense fallback={<PageLoader />}>
                <Pricing />
              </Suspense>
            } />
            <Route path="/privacy" element={
              <Suspense fallback={<PageLoader />}>
                <Privacy />
              </Suspense>
            } />
            <Route path="/terms" element={
              <Suspense fallback={<PageLoader />}>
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
              <Suspense fallback={<PageLoader />}>
                <OwnershipStatement />
              </Suspense>
            } />
            <Route path="/features" element={
              <Suspense fallback={<PageLoader />}>
                <Features />
              </Suspense>
            } />
            <Route path="/contact" element={
              <Suspense fallback={<PageLoader />}>
                <Contact />
              </Suspense>
            } />
            
            {/* Protected routes */}
            <Route path="/*" element={
              <Layout>
                <Routes>
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <Suspense fallback={<PageLoader />}>
                        <Dashboard />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/clients" element={
                    <ProtectedRoute>
                      <Suspense fallback={<PageLoader />}>
                        <Clients />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/cases" element={
                    <ProtectedRoute>
                      <Suspense fallback={<PageLoader />}>
                        <Cases />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/documents" element={
                    <ProtectedRoute>
                      <Suspense fallback={<PageLoader />}>
                        <Documents />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/reminders" element={
                    <ProtectedRoute>
                      <Suspense fallback={<PageLoader />}>
                        <Reminders />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/settings" element={
                    <ProtectedRoute>
                      <Suspense fallback={<PageLoader />}>
                        <Settings />
                      </Suspense>
                    </ProtectedRoute>
                  } />
                  <Route path="/feedback" element={
                    <ProtectedRoute>
                      <Suspense fallback={<PageLoader />}>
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
