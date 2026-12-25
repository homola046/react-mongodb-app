import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUsers } from 'react-icons/fa';

const Dashboard = () => {
  const { user, users, fetchAllUsers } = useAuth();

  useEffect(() => {
    fetchAllUsers();
  }, []);

  if (!user) return <p>Načítání profilu...</p>;

  return (
    <div>
      {/* Karta aktuálního uživatele */}
      <div
        style={{
          background: '#fff',
          padding: '24px',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '32px',
        }}
      >
        <img
          src={user.image}
          alt={user.name}
          style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #3b82f6' }}
        />
        <div>
          <h2 style={{ margin: '0 0 6px 0', color: '#0f172a' }}>
            {user.name} {user.surname}
          </h2>
          <p style={{ margin: '0 0 4px 0', color: '#475569' }}>E-mail: {user.email}</p>
          <p style={{ margin: 0, color: '#475569' }}>Věk: {user.age} let</p>
        </div>
      </div>

      {/* Seznam všech uživatelů */}
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a' }}>
        <FaUsers color="#3b82f6" /> Všichni registrovaní uživatelé ({users.length})
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
        {users.map((u) => (
          <div
            key={u._id}
            style={{
              background: '#fff',
              padding: '16px',
              borderRadius: '8px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <img
              src={u.image}
              alt={u.name}
              style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div>
              <div style={{ fontWeight: 'bold', color: '#0f172a' }}>
                {u.name} {u.surname}
              </div>
              <div style={{ fontSize: '13px', color: '#64748b' }}>{u.email}</div>
              <div style={{ fontSize: '13px', color: '#64748b' }}>Věk: {u.age}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
