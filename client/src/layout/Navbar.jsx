import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();

  const linkStyle = {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  };

  return (
    <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      <Link to="/" style={linkStyle}>Domů</Link>
      {user ? (
        <>
          <Link to="/dashboard" style={linkStyle}>
            <FaUserCircle /> Dashboard ({user.name})
          </Link>
          <button
            onClick={logout}
            style={{
              background: '#ef4444',
              color: '#fff',
              border: 'none',
              padding: '8px 14px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <FaSignOutAlt /> Odhlásit
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={linkStyle}>Přihlášení</Link>
          <Link
            to="/register"
            style={{
              ...linkStyle,
              background: '#3b82f6',
              padding: '8px 14px',
              borderRadius: '6px',
            }}
          >
            Registrace
          </Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
