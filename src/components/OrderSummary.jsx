import { formatPrice } from '../utils/format.js';

// Tabla resumen del pedido: libro, cantidad, subtotal y total.
function OrderSummary({ items, total }) {
  return (
    <table className="summary">
      <thead>
        <tr>
          <th>Libro</th>
          <th className="num">Cant.</th>
          <th className="num">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        {items.map(function renderRow(item) {
          const subtotal = item.book.price * item.quantity;
          return (
            <tr key={item.book.id}>
              <td>{item.book.title}</td>
              <td className="num">{item.quantity}</td>
              <td className="num">{formatPrice(subtotal)}</td>
            </tr>
          );
        })}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={2}>Total</td>
          <td className="num">{formatPrice(total)}</td>
        </tr>
      </tfoot>
    </table>
  );
}

export default OrderSummary;
