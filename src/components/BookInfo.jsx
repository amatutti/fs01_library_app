import CategoryChip from './CategoryChip.jsx';

// Datos del libro en la ficha: título, autor, sinopsis y ficha técnica.
function BookInfo({ book }) {
  return (
    <section className="book-info">
      <CategoryChip category={book.category} />
      <h2 className="book-info__title">{book.title}</h2>
      <p className="book-info__author">{book.author}</p>
      <p className="book-info__rating">Valoración {book.rating} / 5</p>
      <p className="book-info__description">{book.description}</p>

      <dl className="book-info__specs">
        <dt>Código</dt>
        <dd>{book.code}</dd>
        <dt>Año</dt>
        <dd>{book.year}</dd>
        <dt>Páginas</dt>
        <dd>{book.pages}</dd>
        <dt>Stock</dt>
        <dd>{book.stock} uds.</dd>
      </dl>
    </section>
  );
}

export default BookInfo;
