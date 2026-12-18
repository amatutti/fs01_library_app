import { Link, useNavigate } from 'react-router-dom';
import Icon from './Icon.jsx';
import CartButton from './CartButton.jsx';

// Cabecera superior de todas las vistas.
// - Sin "title": muestra el logo de la librería.
// - showBack: flecha para volver a la pantalla anterior.
// - showCart: icono del carrito (solo en Home y Libro).
// - showLogin: enlace "Iniciar sesión" (solo en la landing).
function Header({ title, showBack = false, showCart = false, showLogin = false }) {
  const navigate = useNavigate();

  function handleBack() {
    navigate(-1); // -1 = una página atrás en el historial
  }

  // Con logo (sin título) las columnas se reparten distinto: ver index.css
  let className = 'header';
  if (!title) {
    className = 'header header--logo';
  }

  return (
    <header className={className}>
      <div className="header__left">
        {showBack && (
          <button className="icon-button" onClick={handleBack} aria-label="Volver">
            <Icon name="back" />
          </button>
        )}
        {!title && (
          <Link to="/" className="logo">
            <Icon name="book" />
            <span>Relatos de papel</span>
          </Link>
        )}
      </div>

      {/* Columna central: el título o un hueco vacío */}
      {title ? <h1 className="header__title">{title}</h1> : <span />}

      <div className="header__right">
        {showCart && <CartButton />}
        {showLogin && <Link to="/login" className="header__link">Iniciar sesión</Link>}
      </div>
    </header>
  );
}

export default Header;
