import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NavbarComponent from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardUser from './pages/DashboardUser';
import DashboardWorker from './pages/DashboardWorker';
import DashboardAdmin from './pages/DashboardAdmin';
import SocialFeed from './pages/SocialFeed';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

function App() {
  const { role, token } = useAuth();

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
        <NavbarComponent />
        <div className="container mt-4" style={{ flex: 1, paddingBottom: 20 }}>
          <Routes>
            <Route path="/" element={<Navigate to={token ? "/home" : "/login"} replace />} />
            <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/login" element={token ? <Navigate to="/home" replace /> : <Login />} />
            <Route path="/register" element={token ? <Navigate to="/home" replace /> : <Register />} />

            {/* Dashboards/social are only for logged-in users */}
            <Route path="/dashboard/user" element={<ProtectedRoute><DashboardUser /></ProtectedRoute>} />
            <Route path="/dashboard/worker" element={<ProtectedRoute><DashboardWorker /></ProtectedRoute>} />
            <Route path="/dashboard/admin" element={<ProtectedRoute><DashboardAdmin /></ProtectedRoute>} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                {role === 'ADMIN' ? <Navigate to="/dashboard/admin" /> :
                 role === 'WORKER' ? <Navigate to="/dashboard/worker" /> :
                 role === 'USER' ? <Navigate to="/dashboard/user" /> :
                 <Navigate to="/login" />}
              </ProtectedRoute>
            } />
            <Route path="/social" element={<ProtectedRoute><SocialFeed /></ProtectedRoute>} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}


export default App;
