import { formatDate, formatPrice } from '../utils/format.js';

// Un pedido del historial: número, fecha, total y libros comprados.
function OrderCard({ order }) {
  const bookNames = [];
  for (const item of order.items) {
    let name = item.title;
    if (item.quantity > 1) {
      name = name + ' (×' + item.quantity + ')';
    }
    bookNames.push(name);
  }

  return (
    <li className="order-card">
      <div className="order-card__top">
        <span className="order-card__id">{order.id}</span>
        <span className="order-card__date">{formatDate(order.date)}</span>
        <strong>{formatPrice(order.total)}</strong>
      </div>
      <p className="order-card__books">{bookNames.join(' · ')}</p>
    </li>
  );
}

export default OrderCard;
