import React, { useState } from 'react';
import { currency } from '../lib/currency.js';
import { linePrice, subtotal } from '../lib/pricing.js';

function runTests() {
  const tests = [];
  tests.push({ name: 'currency(0)', expected: '$0.00', got: currency(0) });
  tests.push({ name: 'currency(12.345) rounds', expected: '$12.35', got: currency(12.345) });
  tests.push({ name: 'currency(NaN) => $0.00', expected: '$0.00', got: currency(Number('x')) });
  tests.push({ name: 'currency(-1.2) preserves sign', expected: '$-1.20', got: currency(-1.2) });

  const fakeItem = { price: 10 };
  const lp1 = linePrice(fakeItem, { size: 'Large (+$2.50)' }, [{ price: 1.5 }], 2);
  tests.push({ name: 'linePrice surcharges+addon x2', expected: 28, got: lp1 });
  const lp2 = linePrice(fakeItem, { size: 'Regular' }, [], 0);
  tests.push({ name: 'linePrice qty clamp', expected: 10, got: lp2 });
  const lp3 = linePrice(fakeItem, { note: 'No upcharge' }, [], 3);
  tests.push({ name: 'linePrice no surcharge string', expected: 30, got: lp3 });

  const cart = [
    { item: { price: 5 }, selections: {}, addons: [], qty: 1 },
    { item: { price: 3 }, selections: { size: 'Large (+$1)' }, addons: [{ price: 0.5 }], qty: 2 },
  ];
  tests.push({ name: 'subtotal of two lines', expected: 14, got: subtotal(cart) });
  tests.push({ name: 'subtotal empty cart', expected: 0, got: subtotal([]) });

  return tests.map((t) => ({ ...t, pass: t.got === t.expected }));
}

export default function DiagnosticsPanel() {
  const [open, setOpen] = useState(false);
  const results = runTests();
  const allPass = results.every((r) => r.pass);
  return (
    <div style={{ position: 'fixed', right: 12, bottom: 64, zIndex: 6000 }}>
      <button onClick={() => setOpen((v) => !v)} style={{ border: '1px solid #e4e4e7', background: allPass ? '#ecfeff' : '#fee2e2', color: '#0a0a0a', borderRadius: 12, padding: '8px 12px', fontWeight: 800 }}>
        {allPass ? 'Diagnostics: PASS' : 'Diagnostics: FAIL'}
      </button>
      {open && (
        <div style={{ marginTop: 8, border: '1px solid #e4e4e7', background: '#fff', borderRadius: 12, padding: 12, width: 360, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
          <div style={{ fontWeight: 800, marginBottom: 6 }}>Runtime Tests</div>
          {results.map((r, i) => (
            <div key={i} style={{ fontSize: 13, marginBottom: 6 }}>
              <span style={{ fontWeight: 700 }}>{r.pass ? '✅' : '❌'} {r.name}</span>
              <div style={{ color: '#71717a' }}>got: {String(r.got)} | expected: {String(r.expected)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
