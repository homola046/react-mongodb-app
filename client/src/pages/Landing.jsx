import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { user } = useAuth();

  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h1 style={{ fontSize: '36px', color: '#0f172a', marginBottom: '16px' }}>
        Vítejte v MERN + Cloudinary aplikaci
      </h1>
      <p style={{ fontSize: '18px', color: '#475569', marginBottom: '32px' }}>
        Kompletní autentizace pomocí HTTP-only cookies, MongoDB a nahrávání avatarů.
      </p>
      {user ? (
        <Link
          to="/dashboard"
          style={{
            background: '#10b981',
            color: '#fff',
            padding: '12px 24px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          Přejít do Dashboardu
        </Link>
      ) : (
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link
            to="/register"
            style={{
              background: '#3b82f6',
              color: '#fff',
              padding: '12px 24px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            Vytvořit účet
          </Link>
          <Link
            to="/login"
            style={{
              background: '#e2e8f0',
              color: '#0f172a',
              padding: '12px 24px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            Přihlásit se
          </Link>
        </div>
      )}
    </div>
  );
};

export default Landing;
