import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import CartButton from '../components/CartButton';
import { AccountMenu } from '../components/AccountMenu';

import { FaSignOutAlt } from 'react-icons/fa';

import '../styles/Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth();

  const linkStyle = {
    
  };

  return (
    <nav className='navbar'>
      <div className='navbar-links'>
        <Link to="/" className='navbar-link'>Home</Link>
        <Link to="/products" className='navbar-link'>Products</Link>
        <Link to="/blog" className='navbar-link'>Blog</Link>
        <Link to="/contact" className='navbar-link'>Contact</Link>
      </div>
      <div className='navbar-user'>
        {user ? (
          <div className='navbar-cart'>
            <CartButton />
            <AccountMenu />
          </div>
        ) : (
          <div className='navbar-auth'>
            <Link to="/login" className='auth-link-login'>
              Sign In
            </Link>
            <Link to="/register" className='auth-link-register'>
              SIGN UP
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
