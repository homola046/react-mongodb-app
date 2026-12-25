import React from "react";

const ERROR_STYLES = {
  info: {
    color: "#1e40af",
    fontSize: '12px',
    marginTop: '3px'
  },
  success: {
    color: "#166534",
    fontSize: '12px',
    marginTop: '3px'
  },
  warning: {
    color: "#cc0000",
    fontSize: '12px',
    marginTop: '3px'
  },
  error: {
    color: "brown",
    fontSize: '12px',
    marginTop: '3px'
  },
};

export default function Error({ type, message, id }) {
  if (!message) return null;

  return (
    <div
      id={id}
      role='alert' 
    >
      <p
        style={ERROR_STYLES[type] || ERROR_STYLES.error}
      >
          {message}
      </p>
    </div>
  );
}