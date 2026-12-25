import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok) navigate('/dashboard');
  };

  const labelStyle = {
    fontSize: '12px',
    color: '#57534e',
    letterSpacing: '0.8px',
    textTransform: 'uppercase',
  };

  return (
    <div style={{ maxWidth: '420px', margin: '0 auto', ...elegantStyles.card }}>
      <h2 style={{ ...elegantStyles.serifHeading, marginTop: 0, borderBottom: '1px solid #e7e5e4', paddingBottom: '14px', fontSize: '24px' }}>
        Member Sign In
      </h2>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Email Address</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={elegantStyles.input} />

        <label style={labelStyle}>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={elegantStyles.input} />

        <button type="submit" disabled={loading} style={{ ...elegantStyles.btnPrimary, width: '100%', marginTop: '6px' }}>
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
