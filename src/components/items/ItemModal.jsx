import React, { useState } from 'react';
import { currency } from '../../lib/currency.js';
import { linePrice } from '../../lib/pricing.js';

export default function ItemModal({ selected, onClose, onAdd }) {
  const { item } = selected;
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [selections, setSelections] = useState({});
  const [addons, setAddons] = useState([]);

  const toggleAddon = (a) => {
    setAddons((prev) => (prev.find((x) => x.id === a.id) ? prev.filter((x) => x.id !== a.id) : [...prev, a]));
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 4000, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 640, maxHeight: '90vh', background: 'white', overflow: 'hidden', display: 'grid', gridTemplateRows: 'auto 1fr auto', borderRadius: 16 }}>
        <div>
          <div style={{ width: '100%', height: 'min(22vh, 200px)', overflow: 'hidden', background: '#f4f4f5', borderTopLeftRadius: 16, borderTopRightRadius: 16 }}>
            <img alt={item.name} src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, padding: 16, paddingBottom: 8 }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>{item.name}</div>
              <div style={{ fontSize: 12, color: '#71717a' }}>{item.desc}</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{currency(item.price)}</div>
          </div>
        </div>

        <div style={{ overflowY: 'auto', padding: 16, paddingTop: 8 }}>
          {Object.entries(item.options || {}).map(([key, arr]) => (
            <div key={key} style={{ marginBottom: 12 }}>
              <div style={{ marginBottom: 4, fontSize: 14, fontWeight: 600, textTransform: 'capitalize' }}>{key}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {arr.map((opt) => (
                  <button key={opt} onClick={() => setSelections((s) => ({ ...s, [key]: opt }))} style={{ border: '1px solid #e4e4e7', borderRadius: 16, padding: '6px 10px', fontWeight: 600, fontSize: 13, background: selections[key] === opt ? '#000' : '#fff', color: selections[key] === opt ? '#fff' : '#000' }}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div style={{ marginBottom: 12 }}>
            <div style={{ marginBottom: 4, fontSize: 14, fontWeight: 600 }}>Special instructions</div>
            <input placeholder="e.g., Light spice, extra cilantro" value={note} onChange={(e) => setNote(e.target.value)} style={{ width: '100%', border: '1px solid #e4e4e7', borderRadius: 12, padding: '6px 10px', fontSize: 14 }} />
          </div>

          {item.addons?.length ? (
            <div style={{ marginBottom: 12 }}>
              <div style={{ marginBottom: 4, fontSize: 14, fontWeight: 600 }}>Add-ons</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {item.addons.map((a) => (
                  <button key={a.id} onClick={() => toggleAddon(a)} style={{ border: '1px solid #e4e4e7', borderRadius: 16, padding: '6px 10px', fontWeight: 600, fontSize: 13, background: addons.find((x) => x.id === a.id) ? '#000' : '#fff', color: addons.find((x) => x.id === a.id) ? '#fff' : '#000' }}>
                    {a.name} (+{currency(a.price)})
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ border: '1px solid #e4e4e7', background: '#fff', borderRadius: 12, padding: '4px 10px', fontWeight: 700 }}>-</button>
              <span style={{ width: 28, textAlign: 'center', fontWeight: 700 }}>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} style={{ border: '1px solid #e4e4e7', background: '#fff', borderRadius: 12, padding: '4px 10px', fontWeight: 700 }}>+</button>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{currency(linePrice(item, selections, addons, qty))}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, borderTop: '1px solid #e4e4e7', background: '#fff', padding: 12 }}>
          <button onClick={onClose} style={{ border: '1px solid #e4e4e7', background: '#fff', borderRadius: 16, padding: '8px 12px', fontWeight: 700 }}>Cancel</button>
          <button onClick={() => onAdd({ ...item, noteFromItem: note }, selections, addons, qty)} aria-label="Add to cart" style={{ border: '1px solid #000', background: '#000', color: '#fff', borderRadius: 16, padding: '12px 18px', fontWeight: 800, fontSize: 15, boxShadow: '0 2px 0 rgba(0,0,0,0.2)' }}>
            Add to Cart • {currency(linePrice(item, selections, addons, qty))}
          </button>
        </div>
      </div>
    </div>
  );
}
