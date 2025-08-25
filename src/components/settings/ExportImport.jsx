import React, { useState } from 'react';
import Button from '../primitives/Button.jsx';

export default function ExportImport({ menu, setMenu }) {
  const [open, setOpen] = useState(false);
  const [jsonText, setJsonText] = useState('');
  const exportMenu = () => setJsonText(JSON.stringify(menu, null, 2));
  const importMenu = () => {
    try {
      const data = JSON.parse(jsonText);
      if (Array.isArray(data)) setMenu(data);
      else alert('JSON must be an array of categories');
    } catch {
      alert('Invalid JSON');
    }
  };
  return (
    <div>
      <Button onClick={() => setOpen((v) => !v)}>{open ? 'Hide' : 'Export/Import JSON'}</Button>
      {open && (
        <div style={{ marginTop: 8 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
            <Button onClick={exportMenu}>Export</Button>
            <Button onClick={importMenu} style={{ background: '#fef9c3' }}>Import</Button>
          </div>
          <textarea value={jsonText} onChange={(e) => setJsonText(e.target.value)} placeholder='Paste menu JSON here' style={{ width: 420, height: 160, border: '1px solid #e4e4e7', borderRadius: 10, padding: 8 }} />
        </div>
      )}
    </div>
  );
}
