import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { elegantStyles } from '../styles/elegantTheme';

export default function Dashboard() {
  const { user, users, fetchallusers, uploadAvatar, loading } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    if (user) {
      fetchallusers();
    }
  }, [user]);

  if (!user) {
    return (
      <div style={elegantStyles.card}>
        <p style={{ margin: 0, color: '#57534e' }}>Please sign in to access your membership dashboard.</p>
      </div>
    );
  }

  const handleImageUpdate = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    await uploadAvatar(selectedFile);
    setSelectedFile(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Authenticated Member Card */}
      <div style={elegantStyles.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
          <h2 style={{ ...elegantStyles.serifHeading, margin: 0, fontSize: '24px' }}>Authenticated Member Profile</h2>
          <span style={elegantStyles.pill}>ID: {user._id}</span>
        </div>

        <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <img
            src={user.image}
            alt="Member Portrait"
            style={{
              width: '132px',
              height: '132px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid #e7e5e4',
              padding: '3px',
            }}
          />

          <div style={{ flex: 1, minWidth: '260px', fontSize: '14px', lineHeight: '2.1', color: '#292524' }}>
            <div><strong style={{ color: '#78716c', fontWeight: '500' }}>Name:</strong> {user.name}</div>
            <div><strong style={{ color: '#78716c', fontWeight: '500' }}>Surname:</strong> {user.surname}</div>
            <div><strong style={{ color: '#78716c', fontWeight: '500' }}>Email:</strong> {user.email}</div>
            <div><strong style={{ color: '#78716c', fontWeight: '500' }}>Age:</strong> {user.age}</div>
            <div style={{ wordBreak: 'break-all' }}>
              <strong style={{ color: '#78716c', fontWeight: '500' }}>Password:</strong>{' '}
              <code style={{ color: '#b45309', fontSize: '12px', backgroundColor: '#faf9f6', padding: '3px 8px', borderRadius: '4px', border: '1px solid #e7e5e4' }}>
                {user.password}
              </code>
            </div>
          </div>

          <form
            onSubmit={handleImageUpdate}
            style={{
              backgroundColor: '#faf9f6',
              padding: '20px',
              borderRadius: '8px',
              border: '1px solid #e7e5e4',
              minWidth: '250px',
            }}
          >
            <label style={{ display: 'block', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '10px', color: '#57534e' }}>
              Update Portrait (Cloudinary)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              style={{ display: 'block', marginBottom: '14px', fontSize: '12px', color: '#57534e' }}
            />
            <button type="submit" disabled={!selectedFile || loading} style={{ ...elegantStyles.btnPrimary, width: '100%' }}>
              {loading ? 'Uploading...' : 'Upload Portrait'}
            </button>
          </form>
        </div>
      </div>

      {/* All Registered Users */}
      <div style={elegantStyles.card}>
        <h2 style={{ ...elegantStyles.serifHeading, marginTop: 0, marginBottom: '20px', fontSize: '22px' }}>
          All Registered Members ({users.length})
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e7e5e4', color: '#78716c', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                <th style={{ padding: '14px 12px', fontWeight: '500' }}>Portrait</th>
                <th style={{ padding: '14px 12px', fontWeight: '500' }}>Name</th>
                <th style={{ padding: '14px 12px', fontWeight: '500' }}>Surname</th>
                <th style={{ padding: '14px 12px', fontWeight: '500' }}>Email</th>
                <th style={{ padding: '14px 12px', fontWeight: '500' }}>Age</th>
              </tr>
            </thead>
            <tbody>
              {users.map((member) => (
                <tr key={member._id} style={{ borderBottom: '1px solid #f5f5f4' }}>
                  <td style={{ padding: '12px' }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '1px solid #e7e5e4' }}
                    />
                  </td>
                  <td style={{ padding: '12px', fontWeight: '500' }}>{member.name}</td>
                  <td style={{ padding: '12px' }}>{member.surname}</td>
                  <td style={{ padding: '12px', color: '#57534e' }}>{member.email}</td>
                  <td style={{ padding: '12px' }}>{member.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
