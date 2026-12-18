import { useState } from 'react';
import BookCard from './BookCard.jsx';
import Button from './Button.jsx';

const PAGE_SIZE = 24;

// Rejilla de libros. Muestra 24 y un botón "Ver más" para los siguientes.
function BookGrid({ books }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  function handleShowMore() {
    setVisibleCount(visibleCount + PAGE_SIZE);
  }

  const visibleBooks = books.slice(0, visibleCount);
  const hasMore = visibleCount < books.length;

  return (
    <>
      <div className="book-grid">
        {visibleBooks.map(function renderCard(book) {
          // "key" ayuda a React a identificar cada tarjeta de la lista
          return <BookCard key={book.id} book={book} />;
        })}
      </div>

      {hasMore && (
        <div className="book-grid__more">
          <Button variant="secondary" onClick={handleShowMore}>
            Ver más ({books.length - visibleCount} restantes)
          </Button>
        </div>
      )}
    </>
  );
}

export default BookGrid;
