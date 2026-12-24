import { Link } from "react-router-dom";
import { FiAlertCircle } from "react-icons/fi";

export default function Error({ message = "Stránka nebyla nalezena." }) {
  return (
    <div
      style={{
        maxWidth: "520px",
        margin: "64px auto",
        padding: "32px",
        textAlign: "center",
        borderRadius: "12px",
        border: "1px solid #fecaca",
        backgroundColor: "#fff5f5",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <FiAlertCircle size={44} color="#dc2626" />
      <h2 style={{ margin: "16px 0 8px", color: "#7f1d1d" }}>Něco se pokazilo</h2>
      <p style={{ margin: "0 0 24px", color: "#4b5563" }}>{message}</p>
      <Link
        to="/"
        style={{
          display: "inline-block",
          padding: "10px 18px",
          borderRadius: "8px",
          backgroundColor: "#111827",
          color: "#ffffff",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Zpět na úvod
      </Link>
    </div>
  );
}
