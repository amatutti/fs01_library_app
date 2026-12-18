import Icon from './Icon.jsx';

// Barra de búsqueda. Es un "input controlado": su valor viene del padre (value)
// y cada tecla se comunica al padre (onChange).
function SearchBar({ value, onChange }) {
  function handleInput(event) {
    onChange(event.target.value);
  }

  return (
    <div className="search-bar" role="search">
      <Icon name="search" size={20} />
      <input
        type="search"
        placeholder="Buscar por título…"
        value={value}
        onChange={handleInput}
        aria-label="Buscar libros por título"
      />
    </div>
  );
}

export default SearchBar;
