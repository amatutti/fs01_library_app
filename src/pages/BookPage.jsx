import { useParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import BookCover from '../components/BookCover.jsx';
import BookInfo from '../components/BookInfo.jsx';
import AddToCartBar from '../components/AddToCartBar.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Button from '../components/Button.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { books } from '../data/books.js';
import { findBookById } from '../utils/format.js';

// Ficha de un libro (/books/:bookId).
function BookPage() {
  // /books/4 → params.bookId = "4" (texto). Lo pasamos a número para comparar.
  const params = useParams();
  const bookId = Number(params.bookId);
  const book = findBookById(books, bookId);

  let pageTitle = 'Libro no encontrado';
  if (book !== null) {
    pageTitle = book.title;
  }
  // Los hooks se llaman SIEMPRE, antes de cualquier "return" anticipado.
  usePageTitle(pageTitle);

  if (book === null) {
    return (
      <>
        <Header title="Detalle del libro" showBack showCart />
        <main className="page">
          <EmptyState title="Libro no encontrado" text="El libro que buscas no existe o ya no está disponible.">
            <Button to="/home">Volver al catálogo</Button>
          </EmptyState>
        </main>
      </>
    );
  }

  return (
    <>
      <Header title="Detalle del libro" showBack showCart />
      <main className="page book-page">
        <BookCover title={book.title} size="large" />
        <BookInfo book={book} />
      </main>
      <AddToCartBar book={book} />
    </>
  );
}

export default BookPage;
