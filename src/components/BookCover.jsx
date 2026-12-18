// Portada simulada: recuadro gris con las iniciales del título.
// size: "small" (carrito), "medium" (tarjeta), "large" (ficha).
function BookCover({ title, size = 'medium' }) {
  const words = title.split(' ');
  let initials = '';

  for (const word of words) {
    // Solo palabras "importantes" (más de 2 letras) y como máximo 2 iniciales.
    if (word.length > 2 && initials.length < 2) {
      initials = initials + word[0].toUpperCase();
    }
  }

  return (
    <div className={'cover cover--' + size} aria-hidden="true">
      <span>{initials}</span>
    </div>
  );
}

export default BookCover;
