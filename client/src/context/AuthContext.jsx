import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/users',
  withCredentials: true,
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const { data } = await api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.imageUrl;
  };

  const register = async (userData) => {
    const { data } = await api.post('/register', userData);
    setUser(data);
    return data;
  };

  const login = async (credentials) => {
    const { data } = await api.post('/login', credentials);
    setUser(data);
    return data;
  };

  const logout = async () => {
    await api.post('/logout');
    setUser(null);
    setUsers([]);
  };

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
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
