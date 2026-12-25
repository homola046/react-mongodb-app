import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaRocket } from 'react-icons/fa';
import Navbar from './Navbar';
import MobileNavbar from './MobileNavbar';

const Header = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      style={{
        background: '#0f172a',
        color: '#fff',
        padding: '16px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Link
        to="/"
        style={{
          color: '#fff',
          textDecoration: 'none',
          fontSize: '20px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <FaRocket color="#3b82f6" /> MERN Auth
      </Link>

      {isMobile ? <MobileNavbar /> : <Navbar />}
    </header>
  );
};

export default Header;
