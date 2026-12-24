import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import Header from './Header';
import Alert from '../components/Alert';
import Cart from '../pages/Cart';
import { useEffect } from 'react';

export default function RootLayout() {
  const { getCurrentUser } = useAuth();

  useEffect(() => {
    getCurrentUser();
  }, [getCurrentUser]);
  
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f1f5f9',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#0f172a',
      }}
    >
      <Header />
      <Cart />
      <Alert />
      <main style={{ flex: 1, maxWidth: '1100px', width: '100%', margin: '0 auto', padding: '24px 16px' }}>
        <Outlet />
      </main>
      <footer
        style={{
          backgroundColor: '#0f172a',
          color: '#94a3b8',
          textAlign: 'center',
          padding: '16px',
          fontSize: '0.875rem',
        }}
      >
        © {new Date().getFullYear()} CloudUserApp – React, Vite, MongoDB & Cloudinary
      </footer>
    </div>
  );
}
