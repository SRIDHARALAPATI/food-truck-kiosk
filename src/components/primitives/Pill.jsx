import React from 'react';
export default function Pill({ children }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #e4e4e7', borderRadius: 999, padding: '4px 10px', fontSize: 12, fontWeight: 600 }}>
      {children}
    </span>
  );
}
