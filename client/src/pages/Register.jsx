import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function Register() {
  const { register, uploadAvatar, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    age: '',
    password: '',
    confirmPassword: '',
  });
  const [avatarUrl, setAvatarUrl] = useState('');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Uploads avatar directly to Cloudinary when file is selected
  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    const uploadedUrl = await uploadAvatar(file);
    if (uploadedUrl) {
      setAvatarUrl(uploadedUrl);
    }
    setUploadingAvatar(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploadingAvatar) return;

    const success = await register({
      ...formData,
      image: avatarUrl,
    });

    if (success) {
      navigate('/dashboard');
    }
  };

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    color: '#57534e',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    fontWeight: '500',
  };

  return (
    <div style={{ maxWidth: '500px', margin: '12px auto', ...elegantStyles.card }}>
      <div style={{ borderBottom: '1px solid #e7e5e4', paddingBottom: '16px', marginBottom: '24px' }}>
        <span style={elegantStyles.pill}>New Membership</span>
        <h2 style={{ ...elegantStyles.serifHeading, margin: '12px 0 4px', fontSize: '26px' }}>
          Create Your Profile
        </h2>
        <p style={{ margin: 0, fontSize: '13px', color: '#78716c' }}>
          Complete your details below to join the private directory.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div>
            <label style={labelStyle}>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Elena"
              value={formData.name}
              onChange={handleChange}
              required
              style={elegantStyles.input}
            />
          </div>

          <div>
            <label style={labelStyle}>Surname</label>
            <input
              type="text"
              name="surname"
              placeholder="Vance"
              value={formData.surname}
              onChange={handleChange}
              required
              style={elegantStyles.input}
            />
          </div>
        </div>

        <label style={labelStyle}>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="elena@atelier.com"
          value={formData.email}
          onChange={handleChange}
          required
          style={elegantStyles.input}
        />

        <label style={labelStyle}>Age</label>
        <input
          type="number"
          name="age"
          min="1"
          max="120"
          placeholder="28"
          value={formData.age}
          onChange={handleChange}
          required
          style={elegantStyles.input}
        />

        <label style={{ ...labelStyle, color: '#b45309' }}>
          Avatar Portrait (Cloudinary Upload)
        </label>
        <input
          type="file"
          name="avatar"
          accept="image/*"
          onChange={handleAvatarChange}
          disabled={uploadingAvatar || loading}
          style={{
            ...elegantStyles.input,
            padding: '10px',
            backgroundColor: '#faf9f6',
            cursor: 'pointer',
          }}
        />

        {uploadingAvatar && (
          <p style={{ fontSize: '12px', color: '#b45309', marginTop: '-10px', marginBottom: '16px' }}>
            Uploading portrait to Cloudinary...
          </p>
        )}

        {avatarUrl && !uploadingAvatar && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '10px 14px',
              backgroundColor: '#faf9f6',
              border: '1px solid #e7e5e4',
              borderRadius: '8px',
              marginBottom: '18px',
            }}
          >
            <img
              src={avatarUrl}
              alt="Uploaded Avatar"
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid #b45309',
              }}
            />
            <div>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#166534' }}>
                Portrait Ready
              </div>
              <div style={{ fontSize: '11px', color: '#78716c' }}>
                Stored securely on Cloudinary CDN
              </div>
            </div>
          </div>
        )}

        <label style={labelStyle}>Password</label>
        <input
          type="password"
          name="password"
          minLength="6"
          placeholder="Minimum 6 characters"
          value={formData.password}
          onChange={handleChange}
          required
          style={elegantStyles.input}
        />

        <label style={labelStyle}>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          minLength="6"
          placeholder="Repeat your password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          style={elegantStyles.input}
        />

        <button
          type="submit"
          disabled={loading || uploadingAvatar}
          style={{
            ...elegantStyles.btnPrimary,
            width: '100%',
            marginTop: '6px',
            opacity: loading || uploadingAvatar ? 0.65 : 1,
          }}
        >
          {uploadingAvatar
            ? 'Uploading Avatar...'
            : loading
            ? 'Creating Account...'
            : 'Complete Registration'}
        </button>
      </form>

      <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px', color: '#78716c' }}>
        Already a member?{' '}
        <Link to="/login" style={{ color: '#b45309', textDecoration: 'none', fontWeight: '500' }}>
          Sign in here
        </Link>
      </div>
    </div>
  );
}
