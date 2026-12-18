import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import useCart from '../hooks/useCart.js';
import usePageTitle from '../hooks/usePageTitle.js';
import { formatPrice } from '../utils/format.js';

// Checkout (/checkout). Ruta protegida: ProtectedRoute ya comprobó la sesión.
function CheckoutPage() {
  usePageTitle('Checkout');
  const cart = useCart();
  const navigate = useNavigate();

  // Pago simulado. El enunciado exige ESTE orden:
  // 1) alerta  2) vaciar carrito  3) ir a la página principal
  function handlePay() {
    window.alert('¡Pedido realizado con éxito! Gracias por tu compra.');
    cart.clearCart();
    navigate('/home');
  }

  const isEmpty = cart.items.length === 0;

  return (
    <>
      <Header title="Checkout" showBack />
      <main className="page page--narrow">
        <p className="notice">
          <Icon name="lock" size={14} />
          Compra segura: has iniciado sesión
        </p>

        <h2 className="section-title">Resumen de tu pedido</h2>

        {isEmpty ? (
          <EmptyState title="Tu carrito está vacío" text="Añade algún libro desde su ficha para poder pagar." />
        ) : (
          <OrderSummary items={cart.items} total={cart.total} />
        )}

        <div className="checkout-actions">
          {/* "Pagar" desactivado si no hay nada que comprar */}
          <Button onClick={handlePay} disabled={isEmpty} fullWidth>
            Pagar · {formatPrice(cart.total)}
          </Button>
          <Button to="/home" variant="secondary" fullWidth>Seguir comprando</Button>
        </div>
      </main>
    </>
  );
}

export default CheckoutPage;
