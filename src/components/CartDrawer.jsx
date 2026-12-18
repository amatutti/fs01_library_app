import CartItem from './CartItem.jsx';
import EmptyState from './EmptyState.jsx';
import Button from './Button.jsx';
import Icon from './Icon.jsx';
import useCart from '../hooks/useCart.js';
import { formatPrice } from '../utils/format.js';

// Panel desplegable del carrito.
// Móvil: sube desde abajo. Tablet/PC: entra por la derecha (ver index.css).
function CartDrawer() {
  const cart = useCart();

  // Si está cerrado no se pinta nada (renderizado condicional).
  if (!cart.isOpen) {
    return null;
  }

  let body;
  if (cart.items.length === 0) {
    body = (
      <EmptyState title="Tu carrito está vacío" text="Entra en la ficha de un libro para añadirlo.">
        <Button to="/home" variant="secondary" onClick={cart.closeCart}>Explorar el catálogo</Button>
      </EmptyState>
    );
  } else {
    body = (
      <>
        <ul className="drawer__items">
          {cart.items.map(function renderItem(item) {
            return <CartItem key={item.book.id} item={item} />;
          })}
        </ul>
        <div className="drawer__footer">
          <div className="drawer__total">
            <span>Total</span>
            <span>{formatPrice(cart.total)}</span>
          </div>
          {/* Cerramos el panel en el mismo clic que navega al checkout */}
          <Button to="/checkout" onClick={cart.closeCart} fullWidth>Ir al checkout</Button>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Fondo oscuro: al pulsarlo se cierra el panel */}
      <div className="drawer-backdrop" onClick={cart.closeCart} />

      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Carrito">
        <div className="drawer__header">
          <h2 className="drawer__title">Tu carrito ({cart.count})</h2>
          <button className="icon-button" onClick={cart.closeCart} aria-label="Cerrar carrito">
            <Icon name="close" />
          </button>
        </div>
        {body}
      </aside>
    </>
  );
}

export default CartDrawer;
