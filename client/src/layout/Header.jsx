import { FaFeatherAlt } from 'react-icons/fa';
import Navbar from './Navbar';
import MobileNavbar from './MobileNavbar';
import { elegantStyles } from '../styles/elegantTheme';

export default function Header() {
  return (
    <header
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #e7e5e4',
        padding: '0 36px',
        height: '74px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <FaFeatherAlt style={{ color: '#b45309', fontSize: '18px' }} />
        <span style={{ ...elegantStyles.serifHeading, fontSize: '21px', letterSpacing: '2px' }}>
          MAISON <span style={{ color: '#b45309' }}>ATELIER</span>
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Navbar />
        <MobileNavbar />
      </div>
    </header>
  );
}
