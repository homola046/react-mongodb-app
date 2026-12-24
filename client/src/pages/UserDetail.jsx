import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function UserDetail() {
  const { id } = useParams();
  const { fetchUser, apiUrl } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUser(id)
      .then(setProfile)
      .catch((err) => setError(err.message));
  }, [id, fetchUser]);

  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;
  if (!profile) return <p>Načítám...</p>;

  return (
    <div>
      {profile.avatar && (
        <img src={`${apiUrl}${profile.avatar}`} alt={profile.name} style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover' }} />
      )}
      <h2>{profile.name} {profile.surname}</h2>
      <p>E-mail: {profile.email}</p>
      <p>Věk: {profile.age}</p>
    </div>
  );
}
