import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    age: '',
    password: '',
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register, uploadImageToCloudinary } = useAuth();
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setImage(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let uploadedImage = '';
      // 1. Pokud je vybrán obrázek, odešle se na router.post('/upload') -> Cloudinary
      if (image) {
        uploadedImage = await uploadImageToCloudinary(image);
      }

      // 2. Registrace uživatele s vrácenou URL z Cloudinary
      const newUser = await register({
        ...formData,
        age: Number(formData.age),
        image: uploadedImage,
      });

      if (newUser) {
        navigate('/dashboard');
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message || 'Chyba při registraci');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h2>Registrace</h2>
      <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
        <input
          type="text"
          name="name"
          placeholder="Jméno"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="text"
          name="surname"
          placeholder="Příjmení"
          required
          value={formData.surname}
          onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="number"
          name="age"
          placeholder="Věk"
          required
          value={formData.age}
          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
        />
        <input
          type="password"
          name="password"
          placeholder="Heslo"
          required
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />

        <label htmlFor="image">Profilový obrázek:</label>
        <input
          id="image"
          type="file"
          name="image"
          accept="image/*"
          onChange={handleImageChange}
        />

        {preview && (
          <img src={preview} alt="Náhled" className="avatar" />
        )}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Nahrávám a registruji...' : 'Registrovat se'}
        </button>
      </form>
    </div>
  );
};

export default Register;
