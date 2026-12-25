import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 24px' }}>
      <span>Error 404</span>
      <h1 style={{ margin: '16px 0' }}>Page Not Found</h1>
      <p style={{ color: '#78716c', margin: '0 0 28px' }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" style={{ textDecoration: 'none' }}>
        Return Home
      </Link>
    </div>
  );
}
