import { useState } from 'react';
import { Card, Button, Form, Container, InputGroup, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeSlash } from 'react-bootstrap-icons';
import api from '../api';
import './register.css';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('USER');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (role === 'ADMIN' && (username !== 'SnehaAdmin123' || password !== 'password123')) {
      setError('you are not the admin');
      return;
    }

    try {
      const res = await api.post('accounts/register/', { 
        username, email, password, role, first_name: firstName, last_name: lastName 
      });
      
      const backendRole = res?.data?.user?.role;
      const safeRole = backendRole || 'USER';

      login(res.data.access, safeRole, res.data.refresh);

      if (safeRole === 'ADMIN') navigate('/dashboard/admin');
      else if (safeRole === 'WORKER') navigate('/dashboard/worker');
      else navigate('/dashboard/user');
    } catch (err) {
      setError('Failed to register. Username might already exist.');
      console.error(err);
    }
  };

  return (
    <Container fluid className="d-flex justify-content-center align-items-center register-container">
      <Card className="p-4 register-card w-100">
        <h3 className="text-center mb-4 register-title">Register Account</h3>
        {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}
        <Form onSubmit={handleRegister}>
          <Form.Group className="mb-3">
            <Form.Select value={role} onChange={(e) => setRole(e.target.value)} required className="form-select fw-bold text-success">
              <option value="USER">Citizen / Standard User</option>
              <option value="WORKER">Sanitation Worker</option>
              <option value="ADMIN">Platform Administrator</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <InputGroup>
              <Form.Control 
                type={showPassword ? 'text' : 'password'} 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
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
          <Form.Group className="mb-4">
            <Form.Control 
              type={showPassword ? 'text' : 'password'} 
              placeholder="Confirm Password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              required 
            />
          </Form.Group>
          <Button variant="success" type="submit" className="w-100 register-btn">Confirm Registration</Button>

        </Form>
      </Card>
    </Container>
  );
}

export default Register;
