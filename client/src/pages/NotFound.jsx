import { Link } from 'react-router-dom';
import { elegantStyles } from '../styles/elegantTheme';

export default function NotFound() {
  return (
    <div style={{ ...elegantStyles.card, textAlign: 'center', padding: '60px 24px' }}>
      <span style={elegantStyles.pill}>Error 404</span>
      <h1 style={{ ...elegantStyles.serifHeading, fontSize: '36px', margin: '16px 0 10px' }}>Page Not Found</h1>
      <p style={{ color: '#78716c', margin: '0 0 28px', fontSize: '14px' }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" style={{ ...elegantStyles.btnPrimary, textDecoration: 'none' }}>
        Return Home
      </Link>
    </div>
  );
}
