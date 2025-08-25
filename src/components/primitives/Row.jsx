import React from 'react';
export default function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0' }}>
      <div style={{ color: '#52525b' }}>{label}</div>
      <div>{value}</div>
    </div>
  );
}
