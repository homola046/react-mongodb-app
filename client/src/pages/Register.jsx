import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaCloudUploadAlt } from 'react-icons/fa';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    age: '',
    password: '',
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register, uploadImage } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      let imageUrl = '';
      if (image) {
        imageUrl = await uploadImage(image);
      }
      await register({ ...formData, image: imageUrl });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Chyba při registraci');
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '14px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ maxWidth: '420px', margin: '0 auto', background: '#fff', padding: '28px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
      <h2 style={{ marginTop: 0, color: '#0f172a' }}>Registrace</h2>
      {error && <p style={{ color: '#ef4444', marginBottom: '12px' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Jméno" required onChange={handleChange} style={inputStyle} />
        <input type="text" name="surname" placeholder="Příjmení" required onChange={handleChange} style={inputStyle} />
        <input type="email" name="email" placeholder="E-mail" required onChange={handleChange} style={inputStyle} />
        <input type="number" name="age" placeholder="Věk" required onChange={handleChange} style={inputStyle} />
        <input type="password" name="password" placeholder="Heslo" required onChange={handleChange} style={inputStyle} />

        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', cursor: 'pointer', color: '#475569' }}>
          <FaCloudUploadAlt size={20} color="#3b82f6" />
          <span>{image ? image.name : 'Vybrat profilový obrázek'}</span>
          <input type="file" name="image" accept="image/*" onChange={(e) => setImage(e.target.files[0])} style={{ display: 'none' }} />
        </label>

        <button
          type="submit"
          disabled={submitting}
          style={{
            width: '100%',
            padding: '12px',
            background: submitting ? '#94a3b8' : '#3b82f6',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          {submitting ? 'Nahrávám a registruji...' : 'Registrovat se'}
        </button>
      </form>
    </div>
  );
};

export default Register;
