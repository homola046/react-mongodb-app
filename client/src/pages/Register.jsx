import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function Register() {
  const { register, uploadAvatar, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    surname: '',
    email: '',
    age: '',
    password: '',
    confirmPassword: '',
  });
  const [avatarUrl, setAvatarUrl] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Uploads avatar directly to Cloudinary from Register.jsx
  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const uploadedUrl = await uploadAvatar(file);
    if (uploadedUrl) {
      setAvatarUrl(uploadedUrl);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await register({
      ...form,
      image: avatarUrl,
    });
    if (ok) navigate('/dashboard');
  };

  const labelStyle = {
    fontSize: '12px',
    color: '#57534e',
    letterSpacing: '0.8px',
    textTransform: 'uppercase',
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', ...elegantStyles.card }}>
      <h2 style={{ ...elegantStyles.serifHeading, marginTop: 0, borderBottom: '1px solid #e7e5e4', paddingBottom: '14px', fontSize: '24px' }}>
        Membership Registration
      </h2>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Name</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required style={elegantStyles.input} />

        <label style={labelStyle}>Surname</label>
        <input type="text" name="surname" value={form.surname} onChange={handleChange} required style={elegantStyles.input} />

        <label style={labelStyle}>Email Address</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required style={elegantStyles.input} />

        <label style={labelStyle}>Age</label>
        <input type="number" name="age" value={form.age} onChange={handleChange} required style={elegantStyles.input} />

        <label style={{ ...labelStyle, color: '#b45309' }}>Avatar (Upload to Cloudinary)</label>
        <input
          type="file"
          name="avatar"
          accept="image/*"
          onChange={handleAvatarChange}
          style={{ ...elegantStyles.input, padding: '9px' }}
        />

        {avatarUrl && (
          <div style={{ marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <img
              src={avatarUrl}
              alt="Avatar Preview"
              style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #b45309' }}
            />
            <span style={{ fontSize: '12px', color: '#166534' }}>Portrait uploaded to Cloudinary</span>
          </div>
        )}

        <label style={labelStyle}>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required style={elegantStyles.input} />

        <label style={labelStyle}>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          required
          style={elegantStyles.input}
        />

        <button type="submit" disabled={loading} style={{ ...elegantStyles.btnPrimary, width: '100%', marginTop: '6px' }}>
          {loading ? 'Processing...' : 'Complete Registration'}
        </button>
      </form>
    </div>
  );
}
