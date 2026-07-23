import { FormEvent, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const form = new FormData();
      form.append('username', email);
      form.append('password', password);
      const res = await axiosClient.post('/auth/login', form);
      login(res.data.access_token);
      navigate('/home');
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'Login failed');
    }
  };

  return (
    <main>
      <h1>🔐 Welcome Back</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email Address</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Enter your email"
            required 
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
          <div style={{ marginTop: '0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'normal' }}>
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                style={{ width: 'auto' }}
              />
              Show Password
            </label>
          </div>
        </div>
        {error && <div className="error">{error}</div>}
        <button type="submit">Sign In</button>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#6b7280' }}>
          Don't have an account? <a href="/register" style={{ color: '#667eea', textDecoration: 'none', fontWeight: '600' }}>Register here</a>
        </p>
      </form>
    </main>
  );
}

export default LoginPage;
