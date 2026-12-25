import { Routes, Route } from 'react-router-dom';

import RootLayout from './layout/RootLayout';

import Landing from './pages/Landing';

import Register from './pages/Register';
import Login from './pages/Login';

import Dashboard from './pages/Dashboard';

import Cart from './pages/Cart';
import Products from './pages/Products';

import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className='app'>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/products" element={<Products />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}
