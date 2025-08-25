export const currency = (n) => {
  const num = Number.isFinite(n) ? n : 0;
  return `$${num.toFixed(2)}`;
};
