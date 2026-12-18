import { useState, useEffect } from 'react';
import { books } from '../data/books.js';
import { normalizeText } from '../utils/format.js';

// CUSTOM HOOK: busca libros por título.
// - Ignora mayúsculas y tildes ("paramo" encuentra "Pedro Páramo").
// - Espera 300 ms desde la última tecla antes de filtrar (debounce),
//   para no recorrer los 500 libros con cada letra.
// Uso: const { results, isSearching } = useBookSearch(query);
function useBookSearch(query) {
  // Texto "estable": se actualiza 300 ms después de que el usuario deja de escribir.
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  // useEffect: programa un temporizador cada vez que cambia "query".
  useEffect(
    function startDebounceTimer() {
      function applyQuery() {
        setDebouncedQuery(query);
      }
      const timerId = setTimeout(applyQuery, 300);

      // Limpieza: si el usuario escribe otra letra antes de 300 ms,
      // React cancela el temporizador anterior.
      function cancelTimer() {
        clearTimeout(timerId);
      }
      return cancelTimer;
    },
    [query]
  );

  // Filtrado: se calcula a partir de debouncedQuery (no necesita estado propio).
  const searchText = normalizeText(debouncedQuery.trim());
  let results = books;

  if (searchText !== '') {
    results = [];
    for (const book of books) {
      const title = normalizeText(book.title);
      if (title.includes(searchText)) {
        results.push(book);
      }
    }
  }

  // true mientras el usuario está escribiendo (aún no se aplicó el filtro)
  const isSearching = query !== debouncedQuery;

  return { results: results, isSearching: isSearching };
}

export default useBookSearch;
