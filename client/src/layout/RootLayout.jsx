import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import Header from './Header';
import Spinner from '../components/UI/Spinner'

import { Toaster } from 'react-hot-toast';

export default function RootLayout() {
  const { loading, alert, error, clearMessages } = useAuth();

  if (loading) {
    return (
      <div style={{ textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
        <Spinner />
      </div>
    );
  }

  return (
    <div style={{ background: '#fff', height: '100vh' }}>
      <Toaster 
        position="bottom-left"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toasterId="default"
        toastOptions={{
          // Define default options
          className: '',
          duration: 6000,
          removeDelay: 1000,
          style: {
            background: '#363636',
            color: '#fff',
            padding: '15px 20px'
          },
        }}
      />
      <Header />
      <div style={{ display: 'flex', flex: 1 }}>
        <main style={{ flex: 1, margin: '0 auto', width: '100%' }}>
          {alert && (
            <div
              onClick={clearMessages}
              style={{
                background: '#f0fdf4',
                color: '#166534',
                padding: '14px 18px',
                fontSize: '13px',
                borderRadius: 'none',
                borderTop: '1px dashed #166534',
                borderBottom: '1px dashed #166534',
                textAlign: 'center',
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
                background: '#fef2f2',
                color: '#991b1b',
                padding: '14px 18px',
                fontSize: '13px',
                borderRadius: 'none',
                borderTop: '1px dashed #991b1b',
                borderBottom: '1px dashed #991b1b',
                textAlign: 'center',
                cursor: 'pointer',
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
