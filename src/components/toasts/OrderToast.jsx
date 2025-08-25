import React, { useEffect, useRef } from 'react';
import Button from '../primitives/Button.jsx';

export default function OrderToast({ ticket, onClose }) {
  const timerRef = useRef(null);
  useEffect(() => {
    timerRef.current = setTimeout(onClose, 4500);
    return () => clearTimeout(timerRef.current);
  }, [onClose]);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 5000, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: 24 }}>
      <div style={{ pointerEvents: 'auto', width: '100%', maxWidth: 440, border: '1px solid #e4e4e7', borderRadius: 16, background: '#fff', padding: 16, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>Order placed!</div>
            <div style={{ fontSize: 12, color: '#71717a' }}>Show this number at the pickup window</div>
          </div>
          <Button onClick={onClose}>Close</Button>
        </div>
        <div style={{ marginTop: 12, display: 'grid', placeItems: 'center' }}>
          <div style={{ border: '1px solid #e4e4e7', borderRadius: 16, padding: '12px 18px', fontSize: 28, fontWeight: 900, letterSpacing: 2 }}>#{ticket}</div>
        </div>
        <div style={{ marginTop: 12, fontSize: 12, textAlign: 'center', color: '#71717a' }}>A receipt was saved locally (demo). Connect Stripe/Square for real payments & SMS receipts.</div>
      </div>
    </div>
  );
}
