export const linePrice = (item, selections, addons, qty) => {
  let base = item?.price ?? 0;
  const sel = selections || {};
  Object.values(sel).forEach((val) => {
    if (typeof val === 'string' && val.includes('(+$')) {
      const part = val.split('(+$')[1];
      const up = parseFloat(part);
      if (!Number.isNaN(up)) base += up;
    }
  });
  (addons || []).forEach((a) => (base += Number(a.price) || 0));
  const q = Math.max(1, Number(qty) || 1);
  return base * q;
};

export const subtotal = (cart) =>
  (cart || []).reduce((sum, l) => sum + linePrice(l.item, l.selections, l.addons, l.qty), 0);
