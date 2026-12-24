import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CartButton from '../components/CartButton';

export default function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const linkStyle = {
    color: '#e2e8f0',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.95rem',
  };

  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
      <Link to="/" style={linkStyle}>
        Domů
      </Link>

      {token ? (
        <>
          <Link to="/dashboard" style={linkStyle}>
            Dashboard
          </Link>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: '#ef4444',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '7px 14px',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            Odhlásit se
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={linkStyle}>
            Přihlášení
          </Link>
          <Link
            to="/register"
            style={{
              ...linkStyle,
              backgroundColor: '#0284c7',
              padding: '7px 14px',
              borderRadius: '6px',
              color: '#fff',
            }}
          >
            Registrace
          </Link>
        </>
      )}

      <CartButton />
    </nav>
  );
}
