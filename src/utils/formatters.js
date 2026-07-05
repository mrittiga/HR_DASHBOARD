export function formatContactCount(count) {
  return `${count} ${count === 1 ? 'contact' : 'contacts'}`;
}

export function normalizeSearch(value) {
  return value.trim().toLowerCase();
}
