import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // No loading spinner needed - skeleton handles route-level loading

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

