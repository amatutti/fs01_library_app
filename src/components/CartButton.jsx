import Icon from './Icon.jsx';
import useCart from '../hooks/useCart.js';

// Icono del carrito con el número de libros (badge). Al pulsarlo abre el panel.
function CartButton() {
  const cart = useCart();

  return (
    <button className="cart-button" onClick={cart.openCart} aria-label="Abrir carrito">
      <Icon name="cart" />
      {cart.count > 0 && <span className="badge">{cart.count}</span>}
    </button>
  );
}

export default CartButton;
