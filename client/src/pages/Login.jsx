import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Neplatné přihlašovací údaje');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '14px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', background: '#fff', padding: '28px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
      <h2 style={{ marginTop: 0, color: '#0f172a' }}>Přihlášení</h2>
      {error && <p style={{ color: '#ef4444', marginBottom: '12px' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required style={inputStyle} />
        <input type="password" placeholder="Heslo" value={password} onChange={(e) => setPassword(e.target.value)} required style={inputStyle} />
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            background: '#3b82f6',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Přihlásit se
        </button>
      </form>
    </div>
  );
};

export default Login;
