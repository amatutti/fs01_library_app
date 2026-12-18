import Button from './Button.jsx';
import useCart from '../hooks/useCart.js';
import { formatPrice } from '../utils/format.js';

// Barra inferior de la ficha: precio + "Añadir al carrito".
// Es el ÚNICO sitio de la app desde el que se añade un libro (enunciado).
function AddToCartBar({ book }) {
  const cart = useCart();

  function handleAdd() {
    cart.addItem(book);
    cart.openCart(); // abre el panel para que el usuario vea el resultado
  }

  return (
    <div className="add-bar">
      <span className="add-bar__price">{formatPrice(book.price)}</span>
      <Button onClick={handleAdd}>Añadir al carrito</Button>
    </div>
  );
}

export default AddToCartBar;
