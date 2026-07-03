import { useState } from 'react';
import { Form, Button, Container, Card, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeSlash } from 'react-bootstrap-icons';
import api from '../api';
import './login.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('accounts/login/',
         { username, password });
      const roleRes = await api.get('accounts/role/', {
        headers: { Authorization: `Bearer ${res.data.access}` }
      });
      
      const userRole = roleRes.data.role;
      if (userRole === 'ADMIN' && username !== 'SnehaAdmin123') {
        setError('you are not the admin');
        return;
      }
      
      login(res.data.access, userRole, res.data.refresh);
      navigate('/dashboard');
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError('Invalid username or password.');
      } else {
        setError(error || 'An error occurred during login.');
      }
    }
  };

  return (
    <Container fluid className="d-flex justify-content-center align-items-center login-container">
      <Card className="p-4 login-card w-100">
        <h3 className="text-center mb-4 login-title">Log In</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control type="text" value={username} onChange={e => setUsername(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <InputGroup>
              <Form.Control 
                type={showPassword ? 'text' : 'password'} 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
              />
              <InputGroup.Text 
                onClick={() => setShowPassword(!showPassword)} 
                style={{ cursor: 'pointer', background: 'transparent' }}
              >
                {showPassword ? <EyeSlash size={20} /> : <Eye size={20} />}
              </InputGroup.Text>
            </InputGroup>
          </Form.Group>
          <Button type="submit" className="w-100 login-btn text-white">Login</Button>

        </Form>
      </Card>
    </Container>
  );
}

export default Login;
