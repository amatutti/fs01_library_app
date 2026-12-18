import { Link } from 'react-router-dom';

// Botón reutilizable.
// - Con "to" se pinta como enlace de React Router (navega sin recargar).
// - Sin "to" se pinta como <button> normal.
// variant: "primary" (negro) o "secondary" (borde).
function Button({ children, to, onClick, variant = 'primary', type = 'button', disabled = false, fullWidth = false }) {
  let className = 'btn btn--' + variant;
  if (fullWidth) {
    className = className + ' btn--full';
  }

  if (to) {
    return (
      <Link to={to} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export default Button;
