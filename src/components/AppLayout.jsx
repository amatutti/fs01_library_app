import { Outlet } from 'react-router-dom';
import TabBar from './TabBar.jsx';
import CartDrawer from './CartDrawer.jsx';

// Marco común de Home, Libro, Checkout y Perfil.
// <Outlet /> es el hueco donde React Router pinta la página de la ruta actual.
// El CartDrawer vive aquí: así el carrito está disponible en Home y en Libro.
function AppLayout() {
  return (
    <div className="app-layout">
      <div className="app-layout__content">
        <Outlet />
      </div>
      <TabBar />
      <CartDrawer />
    </div>
  );
}

export default AppLayout;
