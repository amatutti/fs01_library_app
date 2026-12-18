// Mensaje para pantallas "vacías": sin resultados, carrito vacío, 404...
// "children" permite poner debajo un botón u otra acción.
function EmptyState({ title, text, children }) {
  return (
    <div className="empty-state">
      <h2 className="empty-state__title">{title}</h2>
      {text && <p className="empty-state__text">{text}</p>}
      {children}
    </div>
  );
}

export default EmptyState;
