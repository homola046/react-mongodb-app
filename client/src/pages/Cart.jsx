import { FaTimes, FaTrash } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cartOpen, setCartOpen, cartItems, setCartItems } = useAuth();

  if (!cartOpen) return null;

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        display: 'flex',
        justifyContent: 'flex-end',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          width: '340px',
          maxWidth: '90vw',
          backgroundColor: '#ffffff',
          height: '100%',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '-4px 0 20px rgba(0,0,0,0.15)',
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: '12px',
              marginBottom: '16px',
            }}
          >
            <h3 style={{ margin: 0, color: '#0f172a' }}>Košík</h3>
            <button
              onClick={() => setCartOpen(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem' }}
            >
              <FaTimes />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <p style={{ color: '#64748b' }}>Košík je prázdný.</p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid #f1f5f9',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600', color: '#1e293b' }}>{item.title}</div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                    {item.qty} × {item.price} Kč
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    cursor: 'pointer',
                  }}
                >
                  <FaTrash />
                </button>
              </div>
            ))
          )}
        </div>

        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: '700',
              fontSize: '1.1rem',
              marginBottom: '12px',
            }}
          >
            <span>Celkem:</span>
            <span>{totalPrice} Kč</span>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#0284c7',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Pokračovat
          </button>
        </div>
      </div>
    </div>
  );
}
