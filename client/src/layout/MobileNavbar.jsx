import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import CartButton from '../components/CartButton';

export default function MobileNavbar() {
  const [open, setOpen] = useState(false);
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate('/login');
  };

  const mobileLinkStyle = {
    display: 'block',
    padding: '12px 0',
    color: '#f8fafc',
    textDecoration: 'none',
    borderBottom: '1px solid #1e293b',
    fontWeight: '500',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <CartButton />
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Menu"
        style={{
          background: 'none',
          border: '1px solid #334155',
          borderRadius: '8px',
          color: '#f8fafc',
          padding: '8px 10px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {open ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: '64px',
            left: 0,
            right: 0,
            backgroundColor: '#0f172a',
            padding: '16px 24px',
            borderBottom: '1px solid #334155',
            zIndex: 999,
          }}
        >
          <Link to="/" onClick={() => setOpen(false)} style={mobileLinkStyle}>
            Domů
          </Link>

          {token ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} style={mobileLinkStyle}>
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  marginTop: '12px',
                  width: '100%',
                  padding: '10px',
                  backgroundColor: '#ef4444',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                Odhlásit se
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} style={mobileLinkStyle}>
                Přihlášení
              </Link>
              <Link to="/register" onClick={() => setOpen(false)} style={mobileLinkStyle}>
                Registrace
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
