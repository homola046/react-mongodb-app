import { useAuth } from '../../context/AuthContext';

export default function Alert() {
  const { alert } = useAuth();

  if (!alert) return null;

  const isError = alert.type === 'error';

  return (
    <div
      style={{
        maxWidth: '1100px',
        margin: '16px auto 0',
        padding: '12px 18px',
        borderRadius: '8px',
        backgroundColor: isError ? '#fee2e2' : '#dcfce7',
        color: isError ? '#991b1b' : '#166534',
        border: `1px solid ${isError ? '#fca5a5' : '#86efac'}`,
        fontWeight: '500',
        textAlign: 'center',
      }}
    >
      {alert.text}
    </div>
  );
}
