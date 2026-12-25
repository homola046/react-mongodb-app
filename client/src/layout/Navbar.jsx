import { Link } from 'react-router-dom';
import { FaShoppingBag, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function Navbar() {
  const { user, logout } = useAuth();

  const linkStyle = {
    color: '#57534e',
    textDecoration: 'none',
    fontSize: '13px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  };

  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <Link to="/" style={linkStyle}>Home</Link>
      {user ? (
        <>
          <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
          <Link to="/cart" style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '6px', color: '#b45309' }}>
            <FaShoppingBag /> Bag
          </Link>
          <button onClick={logout} style={{ ...elegantStyles.btnSubtleDanger, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FaSignOutAlt /> Sign Out
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={linkStyle}>Sign In</Link>
          <Link to="/register" style={{ ...elegantStyles.btnPrimary, textDecoration: 'none' }}>
            Join Atelier
          </Link>
        </>
      )}
    </nav>
  );
}
