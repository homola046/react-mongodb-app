import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || '/api/users';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  // Ukázkový stav košíku pro Cart / CartButton
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    { id: 1, title: 'VIP Členství', price: 299, qty: 1 },
    { id: 2, title: 'Cloud Úložiště +10GB', price: 149, qty: 1 },
  ]);

  const showAlert = useCallback((type, text) => {
    setAlert({ type, text });
    setTimeout(() => setAlert(null), 4000);
  }, []);

  const authHeaders = useCallback(
    () => ({
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    }),
    [token]
  );

  // Upload obrázku přes backend na Cloudinary
  const uploadImageToCloudinary = async (file) => {
    if (!file) return '';
    const formData = new FormData();
    formData.append('image', file);

    // Žádný ruční Content-Type! Axios si ho pro FormData nastaví sám správně
    const { data } = await axios.post(`${API_URL}/upload`, formData, {
      withCredentials: true,
    });

    return data.url;
  };

  // Získání aktuálně přihlášeného uživatele
  const getCurrentUser = useCallback(async () => {
    if (!token) {
      setUser(null);
      return null;
    }
    try {
      const { data } = await axios.get(`${API_URL}/me`, authHeaders());
      setUser(data.user);
      return data.user;
    } catch {
      localStorage.removeItem('token');
      setToken('');
      setUser(null);
      return null;
    }
  }, [token, authHeaders]);

  // Načtení všech registrovaných uživatelů
  const fetchallusers = useCallback(async () => {
    if (!token) return [];
    try {
      const { data } = await axios.get(`${API_URL}`, authHeaders());
      setAllUsers(data.users || []);
      return data.users || [];
    } catch (error) {
      showAlert('error', error.response?.data?.message || 'Nepodařilo se načíst uživatele.');
      return [];
    }
  }, [token, authHeaders, showAlert]);

  // Registrace
  const register = async (formData) => {
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/register`, formData, {
        withCredentials: true,
      });
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      showAlert('success', 'Registrace byla úspěšná!');
      return true;
    } catch (error) {
      showAlert('error', error.response?.data?.message || 'Chyba při registraci.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Přihlášení
  const login = async (credentials) => {
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/login`, credentials, {
        withCredentials: true,
      });
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      showAlert('success', 'Vítej zpět!');
      return true;
    } catch (error) {
      showAlert('error', error.response?.data?.message || 'Neplatné přihlašovací údaje.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Odhlášení
  const logout = async () => {
    try {
      await axios.post(`${API_URL}/logout`, {}, { withCredentials: true });
    } catch {
      // Ignorujeme chybu sítě při odhlášení
    }
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    setAllUsers([]);
    showAlert('success', 'Byl jsi odhlášen.');
  };

  useEffect(() => {
    getCurrentUser();
  }, [getCurrentUser]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        allUsers,
        loading,
        alert,
        showAlert,
        getCurrentUser,
        fetchallusers,
        register,
        login,
        logout,
        uploadImageToCloudinary,
        cartOpen,
        setCartOpen,
        cartItems,
        setCartItems,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
