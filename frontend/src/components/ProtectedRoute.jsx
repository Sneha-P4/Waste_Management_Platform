import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  // Registered/logged-in users can access the site.
  // If not logged in, redirect to login.
  return token ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;

