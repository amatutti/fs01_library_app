import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

// Ruta "guardián": si no hay sesión, redirige a /login.
// Si la hay, deja pasar y pinta la ruta hija en <Outlet />.
function ProtectedRoute() {
  const auth = useAuth();

  if (!auth.isAuthenticated) {
    // replace: /checkout no queda en el historial (el botón "atrás" no vuelve a él)
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
