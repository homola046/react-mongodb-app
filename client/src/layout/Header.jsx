import { useState, useEffect } from 'react';
import Logo from '../components/Logo';
import Navbar from './Navbar';
import MobileNavbar from './MobileNavbar';

export default function Header() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      style={{
        position: 'relative',
        backgroundColor: '#0f172a',
        padding: '0 24px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      }}
    >
      <Logo />
      {isMobile ? <MobileNavbar /> : <Navbar />}
    </header>
  );
}
