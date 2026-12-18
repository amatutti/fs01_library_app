import { startTransition } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import UserCard from '../components/UserCard.jsx';
import OrderList from '../components/OrderList.jsx';
import Button from '../components/Button.jsx';
import useAuth from '../hooks/useAuth.js';
import usePageTitle from '../hooks/usePageTitle.js';

// Perfil (/profile). Ruta protegida: aquí siempre hay usuario.
function ProfilePage() {
  usePageTitle('Mi perfil');
  const auth = useAuth();
  const navigate = useNavigate();

  function logoutAndGoHome() {
    navigate('/');
    auth.logout();
  }

  function handleLogout() {
    // React Router aplica las navegaciones como "transiciones" (prioridad baja),
    // pero logout() sería una actualización normal (prioridad alta) y React la
    // pintaría ANTES: ProtectedRoute vería "sin sesión" en /profile y mandaría a /login.
    // Metiendo las dos en la misma transición, React las aplica JUNTAS → landing.
    startTransition(logoutAndGoHome);
  }

  return (
    <>
      <Header title="Mi perfil" showBack />
      <main className="page page--narrow">
        <UserCard user={auth.user} />

        <div className="section-heading">
          <h2 className="section-title">Últimos pedidos</h2>
          <span className="section-count">máx. 5</span>
        </div>
        <OrderList userId={auth.user.id} />

        <Button variant="secondary" onClick={handleLogout} fullWidth>Cerrar sesión</Button>
      </main>
    </>
  );
}

export default ProfilePage;
