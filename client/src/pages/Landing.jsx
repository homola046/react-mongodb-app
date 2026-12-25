import { Link } from 'react-router-dom';
import { FaShieldAlt, FaCloudUploadAlt, FaUsers } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function Landing() {
  const { user } = useAuth();

  return (
    <div>
      <div style={{ ...elegantStyles.card, marginBottom: '28px', textAlign: 'center', padding: '52px 32px' }}>
        <span style={elegantStyles.pill}>Private Membership &amp; Cloud Registry</span>
        <h1 style={{ ...elegantStyles.serifHeading, fontSize: '34px', margin: '18px 0 14px' }}>
          Refined Identity Management &amp; Digital Archive
        </h1>
        <p style={{ color: '#57534e', fontSize: '15px', lineHeight: '1.8', maxWidth: '640px', margin: '0 auto 28px' }}>
          Crafted with Vite, React, MongoDB, and Cloudinary. Enjoy seamless portrait uploads during registration,
          secure cross-origin authentication on Vercel, and an intimate directory of registered members.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {user ? (
            <Link to="/dashboard" style={{ ...elegantStyles.btnPrimary, textDecoration: 'none' }}>
              Enter Dashboard
            </Link>
          ) : (
            <>
              <Link to="/register" style={{ ...elegantStyles.btnPrimary, textDecoration: 'none' }}>
                Create Membership
              </Link>
              <Link to="/login" style={{ ...elegantStyles.btnOutline, textDecoration: 'none' }}>
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '22px' }}>
        <div style={elegantStyles.card}>
          <FaShieldAlt size={20} color="#b45309" />
          <h3 style={{ ...elegantStyles.serifHeading, margin: '14px 0 8px', fontSize: '18px' }}>Vercel Cross-Origin Auth</h3>
          <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
            HttpOnly JWT cookies paired with strict CORS policies for seamless Vercel deployments.
          </p>
        </div>
        <div style={elegantStyles.card}>
          <FaCloudUploadAlt size={20} color="#b45309" />
          <h3 style={{ ...elegantStyles.serifHeading, margin: '14px 0 8px', fontSize: '18px' }}>Cloudinary Portraits</h3>
          <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
            Direct avatar upload from registration straight to Cloudinary CDN storage.
          </p>
        </div>
        <div style={elegantStyles.card}>
          <FaUsers size={20} color="#b45309" />
          <h3 style={{ ...elegantStyles.serifHeading, margin: '14px 0 8px', fontSize: '18px' }}>Member Registry</h3>
          <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
            Persistent MongoDB records with cryptographic password protection.
          </p>
        </div>
      </div>
    </div>
  );
}
