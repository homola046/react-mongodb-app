import { useState } from 'react';
import { elegantStyles } from '../styles/elegantTheme';

export default function Cart() {
  const [items, setItems] = useState([
    { id: 1, name: 'Annual Atelier Private Membership', price: 240 },
    { id: 2, name: 'Archival Print Monograph Edition', price: 95 },
  ]);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={elegantStyles.card}>
      <h2 style={{ ...elegantStyles.serifHeading, marginTop: 0, fontSize: '24px' }}>Curated Shopping Bag</h2>
      {items.length === 0 ? (
        <p style={{ color: '#78716c', fontSize: '14px' }}>Your shopping bag is currently empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 0',
                borderBottom: '1px solid #f5f5f4',
              }}
            >
              <div>
                <div style={{ fontSize: '15px', fontWeight: '500' }}>{item.name}</div>
                <div style={{ fontSize: '13px', color: '#b45309', marginTop: '4px' }}>${item.price} USD</div>
              </div>
              <button onClick={() => setItems(items.filter((i) => i.id !== item.id))} style={elegantStyles.btnSubtleDanger}>
                Remove
              </button>
            </div>
          ))}
          <div style={{ marginTop: '22px', textAlign: 'right', fontSize: '18px', ...elegantStyles.serifHeading }}>
            Total: <span style={{ color: '#b45309' }}>${total} USD</span>
          </div>
        </>
      )}
    </div>
  );
}
