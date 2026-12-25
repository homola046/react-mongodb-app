import { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import toast from "react-hot-toast";

const AuthContext = createContext();

// Automatically uses VITE_API_URL in production (Vercel) or localhost in development
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/users').replace(/\/$/, '');

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(false);
  const [loadButton, setLoadButton] = useState(false);

  const [alert, setAlert] = useState(null);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const clearMessages = () => {
    setAlert(null);
    setError(null);
  };

  // getcurrentuser
  const getcurrentuser = async () => {
    try {
      const res = await fetch(`${API_URL}/me`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Not authenticated.');
      setUser(data);
    } catch (err) {
      setUser(null);
    }
  }; 

  // fetchallusers
  const fetchallusers = async () => {
    try {
      clearMessages();
      const res = await fetch(`${API_URL}/`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Unable to load member directory.');
      setUsers(data);
    } catch (err) {
      setError(err.message);
    }
  };

  // uploadAvatar – uploads file to Cloudinary via /api/users/upload
  const uploadAvatar = async (file) => {
    try {
      clearMessages();

      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        credentials: 'include',
        // Do NOT set Content-Type header manually; browser adds multipart boundary automatically
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Image upload to Cloudinary failed.');

      if (data.user) {
        setUser(data.user);
        await fetchallusers();
      }

      setAlert('Portrait uploaded to Cloudinary successfully.');
      return data.imageUrl;
    } catch (err) {
      setError(err.message);
      return null;
    }
  };

  // register
  const register = async (payload) => {
    setLoading(true);
    setLoadButton(true);
    try {
      clearMessages();

      const isFormData = payload instanceof FormData;
      const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        credentials: 'include',
        headers: isFormData ? undefined : { 'Content-Type': 'application/json' },
        body: isFormData ? payload : JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed.');

      setUser(data);
      setAlert('Welcome. Your membership profile has been created.');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
      setLoadButton(false);
    }
  };

  // login
  const login = async (email, password) => {
    setLoading(true);
    setLoadButton(true);
    try {
      clearMessages();

      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Invalid email or password.');

      setUser(data);
      setAlert('Welcome back. Your session is now active.');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
      setLoadButton(false);
    }
  };

  // logout
  const logout = async () => {
    setLoadButton(true);

    try {
      clearMessages();

      const res = await fetch(`${API_URL}/logout`, {
        method: 'POST',
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Sign-out failed.');

      setUser(null);
      setUsers([]);
      setAlert('You have been signed out gracefully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadButton(false);
      navigate('/login');
      toast.success('Logout is successfull!')
    }
  };

  useEffect(() => {
    getcurrentuser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        loading,
        alert,
        error,
        clearMessages,
        getcurrentuser,
        fetchallusers,
        register,
        login,
        logout,
        uploadAvatar,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
