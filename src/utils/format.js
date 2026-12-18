// Funciones de ayuda para mostrar datos (no son componentes).

// 19.5 → "$19.50"  (dólares, punto decimal y coma de miles)
export function formatPrice(value) {
  const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  return formatter.format(value);
}

// "2026-12-13" → "13 dic 2026"
export function formatDate(isoDate) {
  const date = new Date(isoDate + 'T00:00:00');
  const formatter = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short', year: 'numeric' });
  return formatter.format(date);
}

// Quita tildes y pasa a minúsculas para comparar textos:
// "Pedro Páramo" → "pedro paramo"
export function normalizeText(text) {
  const lower = text.toLowerCase();
  const withoutAccents = lower.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return withoutAccents;
}

// Busca un libro por su id dentro de una lista. Devuelve null si no existe.
export function findBookById(bookList, id) {
  for (const book of bookList) {
    if (book.id === id) {
      return book;
    }
  }
  return null;
}
