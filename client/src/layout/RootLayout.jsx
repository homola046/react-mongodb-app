import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function RootLayout() {
  const { alert, error, clearMessages } = useAuth();

  return (
    <div style={elegantStyles.appWrapper}>
      <Header />
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '36px', maxWidth: '1160px', margin: '0 auto', width: '100%' }}>
          {alert && (
            <div
              onClick={clearMessages}
              style={{
                backgroundColor: '#f0fdf4',
                border: '1px solid #bbf7d0',
                color: '#166534',
                padding: '14px 18px',
                borderRadius: '8px',
                marginBottom: '24px',
                cursor: 'pointer',
                fontSize: '13px',
              }}
            >
              {alert}
            </div>
          )}
          {error && (
            <div
              onClick={clearMessages}
              style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#991b1b',
                padding: '14px 18px',
                borderRadius: '8px',
                marginBottom: '24px',
                cursor: 'pointer',
                fontSize: '13px',
              }}
            >
              {error}
            </div>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
