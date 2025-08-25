export const stringifyOptionGroups = (obj = {}) =>
  Object.entries(obj).map(([k, arr]) => `${k}: ${arr.join(', ')}`).join('\n');

export const parseOptionGroups = (text) => {
  const out = {};
  (text || '').split(/\n+/).map((ln) => ln.trim()).filter(Boolean).forEach((ln) => {
    const [k, rest] = ln.split(':');
    if (!k || rest == null) return;
    out[k.trim()] = rest.split(',').map((s) => s.trim()).filter(Boolean);
  });
  return out;
};

export const stringifyAddons = (arr = []) =>
  arr.map((a) => `${a.name} | ${a.price}`).join('\n');

export const parseAddons = (text) =>
  (text || '')
    .split(/\n+/)
    .map((ln) => ln.trim())
    .filter(Boolean)
    .map((ln) => {
      const [name, priceStr] = ln.split('|').map((s) => s.trim());
      const price = Number(priceStr);
      return { id: (name || 'addon').toLowerCase().replace(/[^a-z0-9]+/g, '-'), name: name || 'Addon', price: Number.isFinite(price) ? price : 0 };
    });
