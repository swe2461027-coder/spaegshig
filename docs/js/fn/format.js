export function formatPriceMnt(n) {
  return new Intl.NumberFormat('en-US').format(n || 0) + ' ₮';
}
export function formatAbv(abv) {
  return abv > 0 ? `${abv}% ABV` : '0% (Non-Alc)';
}
