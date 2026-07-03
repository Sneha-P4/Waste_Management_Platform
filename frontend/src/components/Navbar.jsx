import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './navbar.css';

function NavbarComponent() {
  const navigate = useNavigate();
  const { token, role, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 premium-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="premium-brand">WasteManager</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/home" className="nav-link-custom">Home</Nav.Link>
            {token && role === 'USER' && (
               <Nav.Link as={Link} to="/dashboard/user" className="nav-link-custom">Report Issue</Nav.Link>
            )}
            {token && role === 'WORKER' && (
               <Nav.Link as={Link} to="/dashboard/worker" className="nav-link-custom">Assigned Tasks</Nav.Link>
            )}
            {token && role === 'ADMIN' && (
               <Nav.Link as={Link} to="/dashboard/admin" className="nav-link-custom">Manage Database</Nav.Link>
            )}
            {token && (
               <Nav.Link as={Link} to="/social" className="nav-link-custom">Posts</Nav.Link>
            )}
          </Nav>
          <Nav>
            {token ? (
              <Button variant="outline-light" onClick={handleLogout} className="logout-btn px-4">Logout</Button>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="nav-link-custom">Login</Nav.Link>
                <Nav.Link as={Link} to="/register" className="nav-link-custom">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
