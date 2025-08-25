import React, { useState } from 'react';
import Button from '../primitives/Button.jsx';
import { stringifyOptionGroups, parseOptionGroups, stringifyAddons, parseAddons } from '../../lib/options.js';
import { fileToDataUrl } from '../../lib/files.js';

export default function ItemEditor({ catId, item, onSave, onDelete }) {
  const [draft, setDraft] = useState({ ...item });
  const [optText, setOptText] = useState(stringifyOptionGroups(item.options));
  const [addonText, setAddonText] = useState(stringifyAddons(item.addons));

  const commit = () => {
    const next = { ...draft, options: parseOptionGroups(optText), addons: parseAddons(addonText) };
    onSave(catId, next);
  };

  const onUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Please choose an image file.'); return; }
    try {
      const dataUrl = await fileToDataUrl(file);
      setDraft((d) => ({ ...d, img: dataUrl }));
    } catch {
      alert('Could not read file');
    }
  };

  return (
    <div style={{ border: '1px solid #e4e4e7', borderRadius: 12, padding: 12, marginTop: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <label>
          <div style={{ fontSize: 12, color: '#71717a' }}>Name</div>
          <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} style={{ width: '100%', border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px' }} />
        </label>
        <label>
          <div style={{ fontSize: 12, color: '#71717a' }}>Price</div>
          <input type="number" step="0.25" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} style={{ width: '100%', border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px' }} />
        </label>
        <label style={{ gridColumn: '1 / -1' }}>
          <div style={{ fontSize: 12, color: '#71717a' }}>Description</div>
          <input value={draft.desc} onChange={(e) => setDraft({ ...draft, desc: e.target.value })} style={{ width: '100%', border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px' }} />
        </label>

        <div style={{ gridColumn: '1 / -1' }}>
          <div style={{ fontSize: 12, color: '#71717a', marginBottom: 4 }}>Image</div>
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 160, height: 100, border: '1px solid #e4e4e7', borderRadius: 12, overflow: 'hidden', background: '#f4f4f5', display: 'grid', placeItems: 'center' }}>
              {draft.img ? (<img alt='preview' src={draft.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />) : (<div style={{ fontSize: 12, color: '#9ca3af' }}>No image</div>)}
            </div>
            <div>
              <input placeholder='Paste image URL' value={draft.img || ''} onChange={(e) => setDraft({ ...draft, img: e.target.value })} style={{ width: '100%', border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px', marginBottom: 6 }} />
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <label style={{ display: 'inline-block', position: 'relative' }}>
                  <span style={{ display: 'inline-block', background: '#f3f4f6', border: '1px dashed #cbd5e1', borderRadius: 12, padding: '8px 12px', fontWeight: 700 }}>Choose File</span>
                  <input type='file' accept='image/*' onChange={onUpload} title='Choose image file' aria-label='Choose image file' style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }} />
                </label>
                <button onClick={() => setDraft({ ...draft, img: '' })} style={{ border: '1px solid #e4e4e7', background: '#fff', borderRadius: 12, padding: '6px 10px', fontWeight: 700 }}>Clear</button>
                <div style={{ fontSize: 12, color: '#71717a' }}>Uploads are stored inline (data URL) so they persist in JSON/export.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
        <label>
          <div style={{ fontSize: 12, color: '#71717a' }}>Option Groups (one per line: group: a, b, c)</div>
          <textarea value={optText} onChange={(e) => setOptText(e.target.value)} style={{ height: 80, width: '100%', border: '1px solid #e4e4e7', borderRadius: 10, padding: 8 }} />
        </label>
        <label>
          <div style={{ fontSize: 12, color: '#71717a' }}>Add-ons (one per line: name | price)</div>
          <textarea value={addonText} onChange={(e) => setAddonText(e.target.value)} style={{ height: 80, width: '100%', border: '1px solid #e4e4e7', borderRadius: 10, padding: 8 }} />
        </label>
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <input type='checkbox' checked={draft.available !== false} onChange={(e) => setDraft({ ...draft, available: e.target.checked })} /> Available
        </label>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <Button onClick={commit} style={{ background: '#ecfeff' }}>Save Item</Button>
          <Button onClick={() => onDelete(catId, item.id)} style={{ background: '#fee2e2' }}>Delete</Button>
        </div>
      </div>
    </div>
  );
}
