import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import CartButton from '../components/CartButton';
import Logout from '../components/UI/Logout';

import { FaBars, FaTimes } from 'react-icons/fa';

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const { user, logout } = useAuth();

    // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
      const handleClickOutside = (event) => {
          if (menuRef.current && !menuRef.current.contains(event.target)) {
              setIsOpen(false);
          }
      };

      const handleKeyDown = (event) => {
          if (event.key === 'Escape') {
              setIsOpen(false);
          }
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      return () => {
          document.removeEventListener('mousedown', handleClickOutside);
          document.removeEventListener('keydown', handleKeyDown);
      };
  }, []);

  return (
    <nav style={{ position: 'relative' }}>
      <div style={{ display: 'flex' }}>
        {user && (
          <CartButton />
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation"
          style={{
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            color: '#18181b',
            padding: '10px',
            marginRight: '15px',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {isOpen ? <FaTimes size={17} /> : <FaBars size={17} />}
        </button>
      </div>
      {isOpen && (
        <div
          ref={menuRef}
          style={{
            position: 'absolute',
            right: 0,
            top: '50px',
            width: '220px',
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            borderRadius: '8px',
            boxShadow: '0 20px 35px -10px rgba(0, 0, 0, 0.12)',
            zIndex: 100,
            overflow: 'hidden',
          }}
        >
          {user ? (
            <div className='navbar-nav'>
              <Link to="/" onClick={() => setIsOpen(false)} className='navbar-link'>Home</Link>
              <Link to="/products" onClick={() => setIsOpen(false)} className='navbar-link'>E-shop</Link>
              <Link to="/blog" onClick={() => setIsOpen(false)} className='navbar-link'>Blog</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className='navbar-link'>Contact</Link>
              <div style={{ borderTop: '1px solid brown' }}>
                <Logout />
              </div>
            </div>
          ) : (
            <div className='navbar-nav'>
              <Link to="/" onClick={() => setIsOpen(false)} className='navbar-link'>Home</Link>
              <Link to="/products" onClick={() => setIsOpen(false)} className='navbar-link'>Products</Link>
              <Link to="/blog" onClick={() => setIsOpen(false)} className='navbar-link'>Blog</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className='navbar-link'>Contact</Link>
              <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid brown', fontWeight: '800' }}>
                <Link to="/login" onClick={() => setIsOpen(false)} className='navbar-link'>Sign In</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className='navbar-link'>Register</Link>
              </div>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
