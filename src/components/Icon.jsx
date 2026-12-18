// Iconos SVG dibujados a mano (sin librerías externas).
// Uso: <Icon name="cart" />  ·  el color lo hereda del texto (currentColor).

function Icon({ name, size = 22 }) {
  let path = null;

  if (name === 'cart') {
    path = (
      <>
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.5 12h12L22 7H6" />
      </>
    );
  } else if (name === 'home') {
    path = <path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" />;
  } else if (name === 'user') {
    path = (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
      </>
    );
  } else if (name === 'back') {
    path = <path d="M19 12H5M11 5l-7 7 7 7" />;
  } else if (name === 'search') {
    path = (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </>
    );
  } else if (name === 'close') {
    path = <path d="M6 6l12 12M18 6L6 18" />;
  } else if (name === 'minus') {
    path = <path d="M6 12h12" />;
  } else if (name === 'plus') {
    path = <path d="M12 6v12M6 12h12" />;
  } else if (name === 'trash') {
    path = <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />;
  } else if (name === 'lock') {
    path = (
      <>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </>
    );
  } else if (name === 'book') {
    path = <path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 5v16" />;
  }

  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {path}
    </svg>
  );
}

export default Icon;
