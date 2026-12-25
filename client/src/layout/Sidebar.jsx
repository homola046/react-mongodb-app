import { Link, useLocation } from 'react-router-dom';
import { FaCompass, FaUserCircle, FaShoppingBag } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const navLinks = [
    { path: '/', label: 'Overview', icon: <FaCompass /> },
    { path: '/dashboard', label: 'Member Directory', icon: <FaUserCircle /> },
    { path: '/cart', label: 'Curated Bag', icon: <FaShoppingBag /> },
  ];

  return (
    <aside
      style={{
        width: '250px',
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e7e5e4',
        padding: '28px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}
    >
      <div
        style={{
          padding: '14px',
          backgroundColor: '#faf9f6',
          border: '1px solid #e7e5e4',
          borderRadius: '8px',
          marginBottom: '16px',
        }}
      >
        <div style={{ fontSize: '10px', color: '#b45309', letterSpacing: '1.4px', textTransform: 'uppercase' }}>
          Authenticated Member
        </div>
        <div style={{ ...elegantStyles.serifHeading, fontSize: '16px', marginTop: '4px' }}>
          {user.name} {user.surname}
        </div>
      </div>

      {navLinks.map((item) => {
        const active = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '11px 14px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '13px',
              letterSpacing: '0.6px',
              backgroundColor: active ? '#faf9f6' : 'transparent',
              color: active ? '#18181b' : '#78716c',
              fontWeight: active ? '600' : '400',
              borderLeft: active ? '3px solid #b45309' : '3px solid transparent',
            }}
          >
            {item.icon} {item.label}
          </Link>
        );
      })}
    </aside>
  );
}
