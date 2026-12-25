import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Users() {
  const { fetchUsers, apiUrl } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch((err) => setError(err.message));
  }, [fetchUsers]);

  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;

  return (
    <div>
      <h1 style={{ margin: '16px 0' }}>Users</h1>
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
        {users.map((u) => (
          <li key={u._id} style={{ display: 'flex', alignItems: 'center', gap: 12, border: '1px solid #ddd', padding: 10 }}>
            {u.image && (
              <img src={`${apiUrl}${u.image}`} alt={u.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} />
            )}
            <div>
              <Link to={`/users/${u._id}`}>
                <strong>{u.name} {u.surname}</strong>
              </Link>
              <div>{u.email} · {u.age} let</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}