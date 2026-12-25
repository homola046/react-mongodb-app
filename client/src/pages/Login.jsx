import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    color: '#57534e',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    fontWeight: '500',
  };

  return (
    <div style={{ maxWidth: '430px', margin: '24px auto', ...elegantStyles.card }}>
      <div style={{ borderBottom: '1px solid #e7e5e4', paddingBottom: '16px', marginBottom: '24px' }}>
        <span style={elegantStyles.pill}>Member Access</span>
        <h2 style={{ ...elegantStyles.serifHeading, margin: '12px 0 4px', fontSize: '26px' }}>
          Welcome Back
        </h2>
        <p style={{ margin: 0, fontSize: '13px', color: '#78716c' }}>
          Sign in with your credentials to access your dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Email Address</label>
        <input
          type="email"
          placeholder="elena@atelier.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={elegantStyles.input}
        />

        <label style={labelStyle}>Password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={elegantStyles.input}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            ...elegantStyles.btnPrimary,
            width: '100%',
            marginTop: '6px',
            opacity: loading ? 0.65 : 1,
          }}
        >
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>
      </form>

      <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px', color: '#78716c' }}>
        Do not have an account yet?{' '}
        <Link to="/register" style={{ color: '#b45309', textDecoration: 'none', fontWeight: '500' }}>
          Create membership
        </Link>
      </div>
    </div>
  );
}
