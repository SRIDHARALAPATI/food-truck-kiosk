import React, { useEffect, useMemo, useState } from 'react';
import Pill from '../primitives/Pill.jsx';
import Button from '../primitives/Button.jsx';
import { currency } from '../../lib/currency.js';
import { subtotal } from '../../lib/pricing.js';
import CartDrawer from '../cart/CartDrawer.jsx';
import ItemModal from '../items/ItemModal.jsx';
import SettingsModal from '../settings/SettingsModal.jsx';
import OrderToast from '../toasts/OrderToast.jsx';
import DiagnosticsPanel from '../DiagnosticsPanel.jsx';
import { SEED_MENU } from '../../data/menu.seed.js';
import { loadLS, saveLS } from '../../lib/storage.js';

const simulatePayment = async (amountCents) => {
  await new Promise((r) => setTimeout(r, 700));
  if (Math.random() < 0.05) throw new Error('Payment failed. Please retry.');
  return { id: `pm_${Math.random().toString(36).slice(2)}`, amount: amountCents };
};

export default function KioskApp() {
  const [menu, setMenu] = useState(loadLS('kiosk_menu', SEED_MENU));
  const [activeCat, setActiveCat] = useState(menu[0]?.id || '');
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState(loadLS('kiosk_cart', []));
  const [tipPct, setTipPct] = useState(loadLS('kiosk_tipPct', 0));
  const [note, setNote] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [orderTicket, setOrderTicket] = useState(null);
  const [orders, setOrders] = useState(loadLS('kiosk_orders', []));
  const [online, setOnline] = useState(navigator.onLine);
  const [editMode, setEditMode] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => saveLS('kiosk_menu', menu), [menu]);
  useEffect(() => saveLS('kiosk_cart', cart), [cart]);
  useEffect(() => saveLS('kiosk_tipPct', tipPct), [tipPct]);
  useEffect(() => saveLS('kiosk_orders', orders), [orders]);

  const activeCategory = useMemo(() => menu.find((c) => c.id === activeCat), [menu, activeCat]);

  const addToCart = (item, selections, addons, qty) => {
    setCart((prev) => [...prev, { item, selections, addons, qty }]);
    setSelected(null);
  };

  const removeFromCart = (idx) => setCart((prev) => prev.filter((_, i) => i !== idx));
  const setQty = (idx, q) => setCart((prev) => prev.map((l, i) => (i === idx ? { ...l, qty: Math.max(1, q) } : l)));

  const tax = useMemo(() => +(subtotal(cart) * 0.0925).toFixed(2), [cart]);
  const tip = useMemo(() => +((subtotal(cart) * tipPct) / 100).toFixed(2), [cart, tipPct]);
  const total = useMemo(() => +(subtotal(cart) + tax + tip).toFixed(2), [cart, tax, tip]);

  const nextTicketNo = () => (orders[0]?.ticket ?? 100) + 1;

  const handlePay = async () => {
    if (!cart.length) return;
    setIsPaying(true);
    try {
      const cents = Math.round(total * 100);
      await simulatePayment(cents);
      const ticket = nextTicketNo();
      const newOrder = {
        id: `ord_${Date.now()}`,
        ticket,
        lines: cart,
        note,
        tipPct,
        totals: { subtotal: subtotal(cart), tax, tip, total },
        createdAt: new Date().toISOString(),
        status: 'PLACED',
        offline: !online,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setOrderTicket(ticket);
      setCart([]);
      setNote('');
      setTipPct(0);
    } catch (e) {
      alert(e.message || 'Payment failed');
    } finally {
      setIsPaying(false);
    }
  };

  const toggleAvailable = (catId, itemId) => {
    setMenu((prev) => prev.map((c) => (c.id !== catId ? c : { ...c, items: c.items.map((it) => (it.id !== itemId ? it : { ...it, available: !it.available })) })));
  };

  const updatePrice = (catId, itemId, newPrice) => {
    setMenu((prev) => prev.map((c) => (c.id !== catId ? c : { ...c, items: c.items.map((it) => (it.id !== itemId ? it : { ...it, price: Math.max(0, Number(newPrice) || it.price) })) })));
  };

  const addCategory = (name) => {
    const id = `cat-${(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-') || `cat_${Math.random().toString(36).slice(2,9)}`}`;
    setMenu((prev) => [...prev, { id, name: name || 'New Category', items: [] }]);
    setActiveCat(id);
  };
  const renameCategory = (catId, name) => setMenu((prev) => prev.map((c) => (c.id === catId ? { ...c, name } : c)));
  const deleteCategory = (catId) => {
    setMenu((prev) => prev.filter((c) => c.id !== catId));
    if (activeCat === catId && menu.length) setActiveCat(menu[0]?.id || '');
  };
  const moveCategory = (catId, dir) => {
    setMenu((prev) => {
      const i = prev.findIndex((c) => c.id === catId);
      if (i < 0) return prev;
      const j = Math.max(0, Math.min(prev.length - 1, i + dir));
      const copy = [...prev];
      const [cat] = copy.splice(i, 1);
      copy.splice(j, 0, cat);
      return copy;
    });
  };

  const upsertItem = (catId, item) => {
    setMenu((prev) => prev.map((c) => {
      if (c.id !== catId) return c;
      const idx = c.items.findIndex((i) => i.id === item.id);
      if (idx >= 0) { const items = [...c.items]; items[idx] = item; return { ...c, items }; }
      return { ...c, items: [...c.items, { ...item, id: item.id || (item.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-') || `item_${Date.now()}` }] };
    }));
  };
  const deleteItem = (catId, itemId) => setMenu((prev) => prev.map((c) => (c.id !== catId ? c : { ...c, items: c.items.filter((i) => i.id !== itemId) })));

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(#fff,#fafafa)', color: '#0a0a0a' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 30, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid #e4e4e7', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(6px)', padding: '12px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ height: 36, width: 36, borderRadius: 16, background: '#000', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800 }}>FT</div>
          <div>
            <div style={{ fontWeight: 800, lineHeight: 1 }}>Food Truck Kiosk</div>
            <div style={{ fontSize: 12, color: '#71717a' }}>Self-order • Pick up at window</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #e4e4e7', borderRadius: 999, padding: '4px 10px', fontSize: 12, fontWeight: 600 }}>{online ? 'Online' : 'Offline'}</span>
          <Button onClick={() => setEditMode((v) => !v)} style={{ background: editMode ? '#fef9c3' : '#fff' }}>
            {editMode ? 'Editing Menu' : 'Quick Edit'}
          </Button>
          <Button onClick={() => setSettingsOpen(true)} title="Settings (edit categories & full menu)">Settings</Button>
          <CartDrawer cart={cart} total={total} onPay={handlePay} isPaying={isPaying} tax={tax} tip={tip} tipPct={tipPct} setTipPct={setTipPct} note={note} setNote={setNote} removeFromCart={removeFromCart} setQty={setQty} />
        </div>
      </div>

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 16px' }}>
        <div style={{ position: 'sticky', top: 56, zIndex: 20, margin: '0 -16px', borderBottom: '1px solid #e4e4e7', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(6px)', padding: '8px 16px' }}>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
            {menu.map((cat) => (
              <Button key={cat.id} onClick={() => setActiveCat(cat.id)} style={{ background: activeCat === cat.id ? '#0a0a0a' : '#fff', color: activeCat === cat.id ? '#fff' : '#000' }}>
                {cat.name}
              </Button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16, padding: '16px 0 24px' }}>
          {activeCategory?.items.map((it) => (
            <div key={it.id} style={{ border: '1px solid #e4e4e7', borderRadius: 16, background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
              <div style={{ width: '100%', aspectRatio: '4/3', overflow: 'hidden', borderTopLeftRadius: 16, borderTopRightRadius: 16, background: '#f4f4f5' }}>
                <img alt={it.name} src={it.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, lineHeight: 1.1 }}>{it.name}</div>
                    <div style={{ fontSize: 12, color: '#71717a' }}>{it.desc}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{currency(it.price)}</div>
                </div>
                {it.available === false && (
                  <div style={{ marginTop: 8, padding: '6px 10px', borderRadius: 12, background: '#f4f4f5', fontSize: 12, fontWeight: 600, color: '#52525b' }}>Sold Out</div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                  <Button disabled={it.available === false} onClick={() => setSelected({ item: it })} style={{ background: '#0a0a0a', color: '#fff' }}>Customize & Add</Button>
                  {editMode && (
                    <>
                      <Button onClick={() => toggleAvailable(activeCategory.id, it.id)}>{it.available !== false ? 'Mark Sold Out' : 'Mark In Stock'}</Button>
                      <input type="number" step="0.25" defaultValue={it.price} onBlur={(e) => updatePrice(activeCategory.id, it.id, e.target.value)} title="Edit price" style={{ width: 96, border: '1px solid #e4e4e7', borderRadius: 12, padding: '6px 10px' }} />
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 96, marginTop: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 800 }}>Recent Orders</div>
          {orders.length === 0 ? (
            <div style={{ marginTop: 6, fontSize: 14, color: '#71717a' }}>No orders yet.</div>
          ) : (
            <div style={{ display: 'flex', gap: 12, overflowX: 'auto', marginTop: 10 }}>
              {orders.slice(0, 10).map((o) => (
                <div key={o.id} style={{ minWidth: 200, border: '1px solid #e4e4e7', borderRadius: 16, background: '#fff', padding: 12, fontSize: 14, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontWeight: 800 }}>#{o.ticket}</div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #e4e4e7', borderRadius: 999, padding: '4px 10px', fontSize: 12, fontWeight: 600 }}>{o.offline ? 'Queued' : o.status}</span>
                  </div>
                  <div style={{ marginTop: 4, fontSize: 12, color: '#71717a' }}>{new Date(o.createdAt).toLocaleTimeString()}</div>
                  <div style={{ marginTop: 8 }}>
                    {o.lines.map((l, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.qty}× {l.item.name}</span>
                        <span style={{ fontWeight: 700 }}>{(l.item.price * l.qty).toLocaleString(undefined, { style: 'currency', currency: 'USD' })}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selected && <ItemModal selected={selected} onClose={() => setSelected(null)} onAdd={addToCart} />}
      {orderTicket && <OrderToast ticket={orderTicket} onClose={() => setOrderTicket(null)} />}
      {settingsOpen && (
        <SettingsModal menu={menu} setMenu={setMenu} activeCat={activeCat} setActiveCat={setActiveCat} onClose={() => setSettingsOpen(false)} addCategory={addCategory} renameCategory={renameCategory} deleteCategory={deleteCategory} moveCategory={moveCategory} upsertItem={upsertItem} deleteItem={deleteItem} />
      )}

      <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 30, borderTop: '1px solid #e4e4e7', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(6px)', padding: 12 }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 12, color: '#71717a' }}>© {new Date().getFullYear()} Food Truck Kiosk – MVP</div>
          <div style={{ fontSize: 12, color: '#71717a' }}>Secure • Tap/Chip/Swipe ready (simulated)</div>
        </div>
      </div>

      <DiagnosticsPanel />
    </div>
  );
}
