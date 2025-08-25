import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '../primitives/Button.jsx';
import Row from '../primitives/Row.jsx';
import { currency } from '../../lib/currency.js';
import { subtotal, linePrice } from '../../lib/pricing.js';

export default function CartDrawer({ cart, total, onPay, isPaying, tax, tip, tipPct, setTipPct, note, setNote, removeFromCart, setQty }) {
  const [open, setOpen] = useState(false);
  const subtotalVal = subtotal(cart);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  return (
    <>
      <Button onClick={() => setOpen(true)}>{`Cart • ${cart.length} ${cart.length === 1 ? 'item' : 'items'} • ${currency(total)}`}</Button>
      {open && createPortal(
        <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 10000, display: 'grid', gridTemplateColumns: '1fr', background: 'rgba(0,0,0,0.5)' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ marginLeft: 'auto', height: '100%', width: '100%', maxWidth: 420, overflowY: 'auto', background: '#fff', padding: 16, boxShadow: '-12px 0 24px rgba(0,0,0,0.2)', position: 'relative' }}>
            <div style={{ position: 'sticky', top: 0, background: '#fff', paddingBottom: 8, zIndex: 2 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontSize: 18, fontWeight: 800 }}>Your Order</div>
                <Button onClick={() => setOpen(false)}>Close</Button>
              </div>
            </div>

            {cart.length === 0 ? (
              <div style={{ marginTop: 16, fontSize: 14, color: '#71717a' }}>Your cart is empty.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {cart.map((l, idx) => (
                  <div key={idx} style={{ border: '1px solid #e4e4e7', borderRadius: 16, padding: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{l.item.name}</div>
                        <div style={{ marginTop: 4, display: 'flex', flexWrap: 'wrap', gap: 6, color: '#71717a', fontSize: 12 }}>
                          {Object.entries(l.selections || {}).map(([k, v]) => (
                            <span key={k}>{k}: {v}</span>
                          ))}
                          {(l.addons || []).map((a) => (
                            <span key={a.id}>+ {a.name}</span>
                          ))}
                        </div>
                        {l.note && <div style={{ marginTop: 4, fontSize: 12, color: '#71717a' }}>Note: {l.note}</div>}
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{currency(linePrice(l.item, l.selections, l.addons, l.qty))}</div>
                    </div>
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Button onClick={() => setQty(idx, l.qty - 1)}>-</Button>
                        <span style={{ width: 32, textAlign: 'center', fontWeight: 700 }}>{l.qty}</span>
                        <Button onClick={() => setQty(idx, l.qty + 1)}>+</Button>
                      </div>
                      <Button onClick={() => removeFromCart(idx)}>Remove</Button>
                    </div>
                  </div>
                ))}

                <div style={{ border: '1px solid #e4e4e7', borderRadius: 16, padding: 12 }}>
                  <div style={{ marginBottom: 6, fontSize: 14, fontWeight: 700 }}>Order note for kitchen (optional)</div>
                  <textarea
                    placeholder="e.g., No onions on any item"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    style={{ height: 80, width: '100%', border: '1px solid #e4e4e7', borderRadius: 12, padding: 10, fontSize: 14 }}
                  />
                </div>

                <div style={{ border: '1px solid #e4e4e7', borderRadius: 16, padding: 12 }}>
                  <div style={{ marginBottom: 8, fontSize: 14, fontWeight: 700 }}>Add a tip?</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[0, 10, 15, 20].map((pct) => (
                      <Button key={pct} onClick={() => setTipPct(pct)} style={{ background: pct === tipPct ? '#0a0a0a' : '#fff', color: pct === tipPct ? '#fff' : '#000' }}>
                        {pct}%
                      </Button>
                    ))}
                    <input
                      type="number"
                      min={0}
                      value={tipPct}
                      onChange={(e) => setTipPct(Number(e.target.value) || 0)}
                      title="Custom tip %"
                      style={{ width: 96, border: '1px solid #e4e4e7', borderRadius: 12, padding: '6px 10px' }}
                    />
                  </div>
                </div>

                <div style={{ border: '1px solid #e4e4e7', borderRadius: 16, padding: 12, fontSize: 14 }}>
                  <Row label="Subtotal" value={currency(subtotalVal)} />
                  <Row label="Tax" value={currency(tax)} />
                  <Row label="Tip" value={currency(tip)} />
                  <hr style={{ margin: '8px 0' }} />
                  <Row label={<span style={{ fontWeight: 800 }}>Total</span>} value={<span style={{ fontWeight: 800 }}>{currency(subtotalVal + tax + tip)}</span>} />
                </div>

                <Button onClick={onPay} style={{ width: '100%', background: '#0a0a0a', color: '#fff', padding: '12px 16px' }} disabled={isPaying}>
                  {isPaying ? 'Processing…' : `Pay ${currency(subtotalVal + tax + tip)}`}
                </Button>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
