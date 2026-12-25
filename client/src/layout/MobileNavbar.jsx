import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaBars, FaTimes } from 'react-icons/fa';

const MobileNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);

  const linkStyle = {
    color: '#fff',
    textDecoration: 'none',
    padding: '12px 0',
    borderBottom: '1px solid #334155',
    display: 'block',
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={toggleMenu}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#fff',
          fontSize: '24px',
          cursor: 'pointer',
        }}
        aria-label="Menu"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '45px',
            right: '0',
            width: '220px',
            background: '#1e293b',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 10px 15px rgba(0,0,0,0.3)',
            zIndex: 1000,
          }}
        >
          <Link to="/" style={linkStyle} onClick={toggleMenu}>Domů</Link>
          {user ? (
            <>
              <Link to="/dashboard" style={linkStyle} onClick={toggleMenu}>
                Dashboard
              </Link>
              <button
                onClick={() => {
                  logout();
                  toggleMenu();
                }}
                style={{
                  marginTop: '12px',
                  width: '100%',
                  background: '#ef4444',
                  color: '#fff',
                  border: 'none',
                  padding: '10px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                Odhlásit se
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={linkStyle} onClick={toggleMenu}>Přihlášení</Link>
              <Link to="/register" style={{ ...linkStyle, borderBottom: 'none' }} onClick={toggleMenu}>
                Registrace
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default MobileNavbar;
