import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// Konfigurace Axios instance pro komunikaci s backendem a přenos cookies
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/users',
  withCredentials: true, // Nutné pro odesílání a ukládání HTTP-only cookies
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Získání aktuálně přihlášeného uživatele podle JWT cookie
  const getCurrentUser = async () => {
    try {
      const { data } = await api.get('/me');
      setUser(data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  // Nahrání obrázku přes Multer na Cloudinary
  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('image', file);

    const { data } = await api.post('/upload', formData, {
      headers: {
        // Přepíše výchozí application/json na multipart/form-data pro přenos souboru
        'Content-Type': 'multipart/form-data',
      },
    });
    return data.imageUrl;
  };

  const handleImageUpload = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);

    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const response = await fetch(
      `https://cloudinary.com{cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    const data = await response.json();
    return data.secure_url;
  };

  // Registrace nového uživatele
  const register = async (userData) => {
    const { data } = await api.post('/register', userData);
    setUser(data);
    return data;
  };

  // Přihlášení uživatele
  const login = async (credentials) => {
    const { data } = await api.post('/login', credentials);
    setUser(data);
    return data;
  };

  // Odhlášení uživatele a smazání JWT cookie
  const logout = async () => {
    await api.post('/logout');
    setUser(null);
    setUsers([]);
  };

  // Načtení seznamu všech registrovaných uživatelů
  const fetchAllUsers = async () => {
    const { data } = await api.get('/');
    setUsers(data);
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        loading,
        register,
        login,
        logout,
        getCurrentUser,
        fetchAllUsers,
        uploadImage,
        handleImageUpload
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
