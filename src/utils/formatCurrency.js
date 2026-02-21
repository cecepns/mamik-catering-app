export default function formatCurrency(value) {
  if (!value && value !== 0) return 'Rp 0';
  const number = Number(value);
  return `Rp ${number
    .toFixed(0)
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

