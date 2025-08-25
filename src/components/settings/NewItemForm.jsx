import React, { useState } from 'react';
import Button from '../primitives/Button.jsx';
import { slug } from '../../lib/ids.js';
import { fileToDataUrl } from '../../lib/files.js';
import { parseOptionGroups, parseAddons } from '../../lib/options.js';

export default function NewItemForm({ catId, onCreate }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [desc, setDesc] = useState('');
  const [img, setImg] = useState('');
  const [optText, setOptText] = useState('');
  const [addonText, setAddonText] = useState('');

  const create = () => {
    if (!name.trim()) return;
    const item = {
      id: slug(name) || `item_${Date.now()}`,
      name: name.trim(),
      price: Number(price) || 0,
      desc: desc.trim(),
      img: img.trim() || 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop',
      options: parseOptionGroups(optText),
      addons: parseAddons(addonText),
      available: true,
    };
    onCreate(catId, item);
    setName(''); setPrice(0); setDesc(''); setImg(''); setOptText(''); setAddonText('');
  };

  const onUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Please choose an image file.'); return; }
    try {
      const dataUrl = await fileToDataUrl(file);
      setImg(dataUrl);
    } catch {
      alert('Could not read file');
    }
  };

  return (
    <div style={{ border: '1px solid #e4e4e7', borderRadius: 12, padding: 12, marginTop: 10, background: '#fafafa' }}>
      <div style={{ fontWeight: 800, marginBottom: 6 }}>Add New Item</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <input placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} style={{ border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px' }} />
        <input type='number' step='0.25' placeholder='Price' value={price} onChange={(e) => setPrice(e.target.value)} style={{ border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px' }} />
        <input placeholder='Description' value={desc} onChange={(e) => setDesc(e.target.value)} style={{ gridColumn: '1 / -1', border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px' }} />

        <div style={{ gridColumn: '1 / -1' }}>
          <div style={{ fontSize: 12, color: '#71717a', marginBottom: 4 }}>Image</div>
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 160, height: 100, border: '1px solid #e4e4e7', borderRadius: 12, overflow: 'hidden', background: '#f4f4f5', display: 'grid', placeItems: 'center' }}>
              {img ? (<img alt='preview' src={img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />) : (<div style={{ fontSize: 12, color: '#9ca3af' }}>No image</div>)}
            </div>
            <div>
              <input placeholder='Paste image URL' value={img} onChange={(e) => setImg(e.target.value)} style={{ width: '100%', border: '1px solid #e4e4e7', borderRadius: 10, padding: '6px 8px', marginBottom: 6 }} />
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <label style={{ display: 'inline-block', position: 'relative' }}>
                  <span style={{ display: 'inline-block', background: '#f3f4f6', border: '1px dashed #cbd5e1', borderRadius: 12, padding: '8px 12px', fontWeight: 700 }}>Choose File</span>
                  <input type='file' accept='image/*' onChange={onUpload} title='Choose image file' aria-label='Choose image file' style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }} />
                </label>
                <Button onClick={() => setImg('')}>Clear</Button>
                <div style={{ fontSize: 12, color: '#71717a' }}>Uploads are stored inline (data URL) so they persist in JSON/export.</div>
              </div>
            </div>
          </div>
        </div>

        <textarea placeholder='Option Groups (group: a, b, c)' value={optText} onChange={(e) => setOptText(e.target.value)} style={{ height: 80, border: '1px solid #e4e4e7', borderRadius: 10, padding: 8 }} />
        <textarea placeholder='Add-ons (name | price)' value={addonText} onChange={(e) => setAddonText(e.target.value)} style={{ height: 80, border: '1px solid #e4e4e7', borderRadius: 10, padding: 8 }} />
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
        <Button onClick={create} style={{ background: '#dcfce7' }}>Create Item</Button>
      </div>
    </div>
  );
}
