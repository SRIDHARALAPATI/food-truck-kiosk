import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '../primitives/Button.jsx';
import ExportImport from './ExportImport.jsx';
import ItemEditor from './ItemEditor.jsx';
import NewItemForm from './NewItemForm.jsx';

export default function SettingsModal({ menu, setMenu, activeCat, setActiveCat, onClose, addCategory, renameCategory, deleteCategory, moveCategory, upsertItem, deleteItem }) {
  const [selectedCatId, setSelectedCatId] = useState(activeCat || menu[0]?.id);
  const cat = menu.find((c) => c.id === selectedCatId) || menu[0];

  useEffect(() => { if (!selectedCatId && menu[0]) setSelectedCatId(menu[0].id); }, [menu, selectedCatId]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const [newCatName, setNewCatName] = useState('');

  return createPortal(
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 12000, display: 'grid', gridTemplateColumns: '1fr', background: 'rgba(0,0,0,0.5)' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ margin: 'auto', width: '100%', maxWidth: 1000, height: '90vh', background: '#fff', borderRadius: 16, overflow: 'hidden', display: 'grid', gridTemplateColumns: '300px 1fr' }}>
        <div style={{ borderRight: '1px solid #e4e4e7', padding: 12, height: '100%', minHeight: 0, overflowY: 'auto' }}>
          <div style={{ fontWeight: 800, marginBottom: 8 }}>Categories</div>
          {menu.map((c, idx) => (
            <div key={c.id} style={{ border: '1px solid #e4e4e7', borderRadius: 12, padding: 8, marginBottom: 8, background: selectedCatId === c.id ? '#f4f4f5' : '#fff' }}>
              <input value={c.name} onChange={(e) => renameCategory(c.id, e.target.value)} onFocus={() => setSelectedCatId(c.id)} style={{ width: '100%', border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px', marginBottom: 6 }} />
              <div style={{ display: 'flex', gap: 6 }}>
                <Button onClick={() => { moveCategory(c.id, -1); }} disabled={idx === 0}>↑</Button>
                <Button onClick={() => { moveCategory(c.id, +1); }} disabled={idx === menu.length - 1}>↓</Button>
                <Button onClick={() => { setActiveCat(c.id); setSelectedCatId(c.id); }}>Open</Button>
                <Button onClick={() => deleteCategory(c.id)} style={{ background: '#fee2e2' }}>Delete</Button>
              </div>
            </div>
          ))}

          <div style={{ marginTop: 8, borderTop: '1px solid #e4e4e7', paddingTop: 8 }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Add New Category</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <input value={newCatName} onChange={(e) => setNewCatName(e.target.value)} placeholder="e.g., Desserts" style={{ flex: 1, border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px' }} />
              <Button onClick={() => { if (!newCatName.trim()) return; addCategory(newCatName.trim()); setNewCatName(''); }}>Add</Button>
            </div>
          </div>

          <div style={{ marginTop: 16, borderTop: '1px solid #e4e4e7', paddingTop: 8 }}>
            <Button onClick={onClose} style={{ width: '100%' }}>Close Settings</Button>
          </div>
        </div>

        <div style={{ padding: 12, height: '100%', minHeight: 0, overflowY: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontWeight: 800 }}>Items in: {cat?.name || '(none)'}</div>
            <ExportImport menu={menu} setMenu={setMenu} />
          </div>

          {!cat ? (
            <div style={{ color: '#71717a', marginTop: 12 }}>No category selected.</div>
          ) : (
            <>
              {cat.items.map((it) => (
                <ItemEditor key={it.id} catId={cat.id} item={it} onSave={upsertItem} onDelete={deleteItem} />
              ))}
              <NewItemForm catId={cat.id} onCreate={upsertItem} />
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
