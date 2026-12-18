import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import SearchBar from '../components/SearchBar.jsx';
import BookGrid from '../components/BookGrid.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Button from '../components/Button.jsx';
import useBookSearch from '../hooks/useBookSearch.js';
import usePageTitle from '../hooks/usePageTitle.js';

// Página principal (/home?q=texto). El texto buscado vive en la URL,
// así se puede compartir el enlace o volver atrás sin perder la búsqueda.
function HomePage() {
  usePageTitle('Catálogo');
  const [searchParams, setSearchParams] = useSearchParams();

  let query = searchParams.get('q');
  if (query === null) {
    query = '';
  }

  const search = useBookSearch(query);

  function handleQueryChange(newQuery) {
    // replace: true → no llena el historial con una entrada por cada letra
    if (newQuery === '') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ q: newQuery }, { replace: true });
    }
  }

  function handleClearSearch() {
    setSearchParams({}, { replace: true });
  }

  let countText = search.results.length + ' libros';
  if (search.results.length === 1) {
    countText = '1 libro';
  }

  let content;
  if (search.results.length === 0 && !search.isSearching) {
    content = (
      <EmptyState title="Sin resultados" text={'No encontramos libros con «' + query + '» en el título.'}>
        <Button variant="secondary" onClick={handleClearSearch}>Ver todo el catálogo</Button>
      </EmptyState>
    );
  } else {
    // key={query}: si cambia la búsqueda, React crea una rejilla nueva
    // y "Ver más" vuelve a empezar en 24.
    content = <BookGrid key={query} books={search.results} />;
  }

  return (
    <>
      <Header showCart />
      <main className="page">
        <SearchBar value={query} onChange={handleQueryChange} />
        <div className="section-heading">
          <h2 className="section-title">Catálogo</h2>
          <span className="section-count">{countText}</span>
        </div>
        {content}
      </main>
    </>
  );
}

export default HomePage;
