import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function MobileNavbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  const itemStyle = {
    display: 'block',
    padding: '14px 20px',
    color: '#292524',
    textDecoration: 'none',
    borderBottom: '1px solid #f5f5f4',
    fontSize: '13px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle Navigation"
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #d6d3d1',
          color: '#18181b',
          padding: '9px 11px',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {open ? <FaTimes size={17} /> : <FaBars size={17} />}
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: '50px',
            width: '220px',
            backgroundColor: '#ffffff',
            border: '1px solid #e7e5e4',
            borderRadius: '8px',
            boxShadow: '0 20px 35px -10px rgba(0, 0, 0, 0.12)',
            zIndex: 100,
            overflow: 'hidden',
          }}
        >
          <Link to="/" onClick={() => setOpen(false)} style={itemStyle}>Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} style={itemStyle}>Dashboard</Link>
              <Link to="/cart" onClick={() => setOpen(false)} style={itemStyle}>Shopping Bag</Link>
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '14px 20px',
                  backgroundColor: '#fef2f2',
                  color: '#991b1b',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} style={itemStyle}>Sign In</Link>
              <Link to="/register" onClick={() => setOpen(false)} style={itemStyle}>Register</Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
