import { FaShoppingCart } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function CartButton() {
  const { cartItems, setCartOpen } = useAuth();
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <button
      onClick={() => setCartOpen(true)}
      style={{
        position: 'relative',
        background: '#1e293b',
        color: '#f8fafc',
        border: '1px solid #334155',
        borderRadius: '8px',
        padding: '8px 12px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
      }}
    >
      <FaShoppingCart size={18} color="#38bdf8" />
      <span
        style={{
          background: '#38bdf8',
          color: '#0f172a',
          borderRadius: '999px',
          padding: '1px 7px',
          fontSize: '0.75rem',
          fontWeight: '700',
        }}
      >
        {totalCount}
      </span>
    </button>
  );
}
