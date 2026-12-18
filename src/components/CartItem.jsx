import BookCover from './BookCover.jsx';
import Icon from './Icon.jsx';
import useCart from '../hooks/useCart.js';
import { formatPrice } from '../utils/format.js';

// Una línea del carrito: portada, título, cantidad × precio y botones.
function CartItem({ item }) {
  const cart = useCart();
  const book = item.book;

  function handleDecrease() {
    cart.decreaseItem(book.id);
  }

  function handleIncrease() {
    cart.addItem(book);
  }

  function handleRemove() {
    cart.removeItem(book.id);
  }

  return (
    <li className="cart-item">
      <BookCover title={book.title} size="small" />
      <div className="cart-item__info">
        <p className="cart-item__title">{book.title}</p>
        <p className="cart-item__meta">
          {item.quantity} × {formatPrice(book.price)}
        </p>
      </div>
      <div className="cart-item__actions">
        <button className="qty-button" onClick={handleDecrease} aria-label="Quitar uno">
          <Icon name="minus" size={16} />
        </button>
        <button className="qty-button" onClick={handleIncrease} aria-label="Añadir uno">
          <Icon name="plus" size={16} />
        </button>
        <button className="qty-button" onClick={handleRemove} aria-label="Eliminar del carrito">
          <Icon name="trash" size={16} />
        </button>
      </div>
    </li>
  );
}

export default CartItem;
