import { NavLink } from 'react-router-dom';
import Icon from './Icon.jsx';
import useCart from '../hooks/useCart.js';

// Barra de navegación inferior (estilo app móvil).
// NavLink añade sola la clase "active" al enlace de la ruta actual.
function TabBar() {
  const cart = useCart();

  return (
    <nav className="tabbar" aria-label="Navegación principal">
      <NavLink to="/home" className="tabbar__item">
        <Icon name="home" />
        <span>Catálogo</span>
      </NavLink>

      <button className="tabbar__item" onClick={cart.openCart}>
        <span className="tabbar__icon">
          <Icon name="cart" />
          {cart.count > 0 && <span className="badge">{cart.count}</span>}
        </span>
        <span>Carrito</span>
      </button>

      <NavLink to="/profile" className="tabbar__item">
        <Icon name="user" />
        <span>Mi cuenta</span>
      </NavLink>
    </nav>
  );
}

export default TabBar;
