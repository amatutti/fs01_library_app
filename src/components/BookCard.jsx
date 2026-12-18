import { Link } from 'react-router-dom';
import BookCover from './BookCover.jsx';
import CategoryChip from './CategoryChip.jsx';
import { formatPrice } from '../utils/format.js';

// Tarjeta de un libro. Toda la tarjeta es un enlace a su ficha.
// IMPORTANTE (enunciado): aquí NO hay botón de añadir al carrito.
function BookCard({ book }) {
  return (
    <article className="book-card">
      <Link to={'/books/' + book.id} className="book-card__link">
        <BookCover title={book.title} />
        <div className="book-card__body">
          <CategoryChip category={book.category} />
          <h3 className="book-card__title">{book.title}</h3>
          <p className="book-card__author">{book.author}</p>
          <p className="book-card__price">{formatPrice(book.price)}</p>
        </div>
      </Link>
    </article>
  );
}

export default BookCard;
