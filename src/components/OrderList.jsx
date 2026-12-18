import OrderCard from './OrderCard.jsx';
import EmptyState from './EmptyState.jsx';
import { orders } from '../data/orders.js';

const MAX_ORDERS = 5;

// Compara dos pedidos por fecha, del más reciente al más antiguo.
// Las fechas "AAAA-MM-DD" se pueden comparar como texto.
function compareByDateDesc(orderA, orderB) {
  if (orderA.date > orderB.date) {
    return -1;
  }
  if (orderA.date < orderB.date) {
    return 1;
  }
  return 0;
}

// Lista con los últimos 5 pedidos del usuario (lo pide el enunciado).
function OrderList({ userId }) {
  // 1) Solo los pedidos de este usuario (array nuevo: no tocamos el mock)
  const userOrders = [];
  for (const order of orders) {
    if (order.userId === userId) {
      userOrders.push(order);
    }
  }

  // 2) Ordenar del más reciente al más antiguo
  userOrders.sort(compareByDateDesc);

  // 3) Quedarnos con los 5 primeros
  const lastOrders = userOrders.slice(0, MAX_ORDERS);

  if (lastOrders.length === 0) {
    return <EmptyState title="Aún no tienes pedidos" />;
  }

  return (
    <ul className="order-list">
      {lastOrders.map(function renderOrder(order) {
        return <OrderCard key={order.id} order={order} />;
      })}
    </ul>
  );
}

export default OrderList;
