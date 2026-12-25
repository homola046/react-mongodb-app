import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import Wrapper from '../layout/Wrapper';

import { FaShieldAlt, FaCloudUploadAlt, FaUsers } from 'react-icons/fa';

import '../styles/Landing.css';

export default function Landing() {
  const { user } = useAuth();

  return (
    <Wrapper>
      <div className='landing'>
        <span>Private Membership &amp; Cloud Registry</span>
        <h1 style={{ margin: '16px 0' }}>Refined Identity Management &amp; Digital Archive</h1>
        <p style={{ color: '#57534e', fontSize: '15px', lineHeight: '1.8', maxWidth: '640px', margin: '0 auto 28px' }}>
          Crafted with Vite, React, MongoDB, and Cloudinary. Enjoy seamless portrait uploads during registration,
          secure cross-origin authentication on Vercel, and an intimate directory of registered members.
        </p>
        <div className='landing-user'>
          {user ? (
            <Link to="/dashboard">
              Enter Dashboard
            </Link>
          ) : (
            <div className='landing-user-links'>
              <Link to="/register">
                Create Membership
              </Link>
              <Link to="/login">
                Sign In
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className='landing-cards'>
        <div className='landing-card'>
          <FaShieldAlt size={20} color="#b45309" />
          <h3 style={{ margin: '14px 0 8px', fontSize: '18px' }}>Vercel Cross-Origin Auth</h3>
          <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
            HttpOnly JWT cookies paired with strict CORS policies for seamless Vercel deployments.
          </p>
        </div>
        <div className='landing-card'>
          <FaCloudUploadAlt size={20} color="#b45309" />
          <h3 style={{ margin: '14px 0 8px', fontSize: '18px' }}>Cloudinary Portraits</h3>
          <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
            Direct avatar upload from registration straight to Cloudinary CDN storage.
          </p>
        </div>
        <div className='landing-card'>
          <FaUsers size={20} color="#b45309" />
          <h3 style={{ margin: '14px 0 8px', fontSize: '18px' }}>Member Registry</h3>
          <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
            Persistent MongoDB records with cryptographic password protection.
          </p>
        </div>
      </div>
    </Wrapper>
  );
}
