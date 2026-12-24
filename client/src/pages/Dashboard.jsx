import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { token, user, allUsers, getCurrentUser, fetchallusers } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    getCurrentUser();
    fetchallusers();
  }, [token, navigate, getCurrentUser, fetchallusers]);

  if (!user) {
    return <p style={{ textAlign: 'center', marginTop: '40px' }}>Načítám profil...</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Sekce 1: Detail přihlášeného uživatele */}
      <section
        style={{
          backgroundColor: '#ffffff',
          padding: '24px',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        }}
      >
        <h2 style={{ marginTop: 0, borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
          Můj profil (Detail uživatele)
        </h2>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
          <img
            src={user.image}
            alt={`${user.name} ${user.surname}`}
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid #0284c7',
            }}
          />

          <div style={{ display: 'grid', gap: '8px', fontSize: '0.95rem', wordBreak: 'break-all' }}>
            <div>
              <strong>Jméno (name):</strong> {user.name}
            </div>
            <div>
              <strong>Příjmení (surname):</strong> {user.surname}
            </div>
            <div>
              <strong>E-mail (email):</strong> {user.email}
            </div>
            <div>
              <strong>Věk (age):</strong> {user.age} let
            </div>
            <div>
              <strong>Obrázek URL (image):</strong>{' '}
              <a href={user.image} target="_blank" rel="noreferrer">
                {user.image}
              </a>
            </div>
            <div>
              <strong>Heslo v DB (password hash):</strong>{' '}
              <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>
                {user.password}
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Sekce 2: Všichni registrovaní uživatelé */}
      <section
        style={{
          backgroundColor: '#ffffff',
          padding: '24px',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        }}
      >
        <h2 style={{ marginTop: 0, borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
          Všichni registrovaní uživatelé ({allUsers.length})
        </h2>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                <th style={{ padding: '12px' }}>Jméno</th>
                <th style={{ padding: '12px' }}>Příjmení</th>
                <th style={{ padding: '12px' }}>E-mail</th>
                <th style={{ padding: '12px' }}>Věk</th>
              </tr>
            </thead>
            <tbody>
              {allUsers.map((u) => (
                <tr key={u._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px' }}>{u.name}</td>
                  <td style={{ padding: '12px' }}>{u.surname}</td>
                  <td style={{ padding: '12px' }}>{u.email}</td>
                  <td style={{ padding: '12px' }}>{u.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
