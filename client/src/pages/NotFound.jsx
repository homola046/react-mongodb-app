import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h1 style={{ fontSize: '4rem', margin: 0, color: '#0284c7' }}>404</h1>
      <p style={{ fontSize: '1.2rem', color: '#475569', marginBottom: '24px' }}>
        Stránka nebyla nalezena.
      </p>
      <Link
        to="/"
        style={{
          padding: '10px 24px',
          backgroundColor: '#0f172a',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '8px',
        }}
      >
        Zpět na úvodní stránku
      </Link>
    </div>
  );
}
