import BookCard from './BookCard.jsx';
import { books, featuredBookIds } from '../data/books.js';
import { findBookById } from '../utils/format.js';

// Libros destacados de la landing.
function FeaturedBooks() {
  const featured = [];
  for (const id of featuredBookIds) {
    const book = findBookById(books, id);
    if (book !== null) {
      featured.push(book);
    }
  }

  return (
    <section className="featured">
      <h2 className="section-title">Destacados</h2>
      <div className="featured__list">
        {featured.map(function renderCard(book) {
          return <BookCard key={book.id} book={book} />;
        })}
      </div>
    </section>
  );
}

export default FeaturedBooks;
