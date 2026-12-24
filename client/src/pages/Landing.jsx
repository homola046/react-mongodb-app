import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { token } = useAuth();

  return (
    <div
      style={{
        textAlign: 'center',
        padding: '60px 20px',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        marginTop: '20px',
      }}
    >
      <h1 style={{ fontSize: '2.25rem', marginBottom: '16px', color: '#0f172a' }}>
        Správa uživatelů s Cloudinary a MongoDB
      </h1>
      <p style={{ fontSize: '1.1rem', color: '#475569', maxWidth: '600px', margin: '0 auto 32px' }}>
        Zaregistruj se, nahraj svůj profilový obrázek přímo do Cloudinary a prohlédni si přehled všech registrovaných členů.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
        {token ? (
          <Link
            to="/dashboard"
            style={{
              padding: '12px 28px',
              backgroundColor: '#0284c7',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600',
            }}
          >
            Přejít na Dashboard
          </Link>
        ) : (
          <>
            <Link
              to="/register"
              style={{
                padding: '12px 28px',
                backgroundColor: '#0284c7',
                color: '#fff',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: '600',
              }}
            >
              Vytvořit účet
            </Link>
            <Link
              to="/login"
              style={{
                padding: '12px 28px',
                backgroundColor: '#e2e8f0',
                color: '#0f172a',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: '600',
              }}
            >
              Přihlásit se
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
