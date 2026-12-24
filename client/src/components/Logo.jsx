import { Link } from 'react-router-dom';
import { FaCloudUploadAlt } from 'react-icons/fa';

export default function Logo() {
  return (
    <Link
      to="/"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        textDecoration: 'none',
        color: '#f8fafc',
        fontWeight: '700',
        fontSize: '1.25rem',
      }}
    >
      <FaCloudUploadAlt size={28} color="#38bdf8" />
      <span>CloudUserApp</span>
    </Link>
  );
}
