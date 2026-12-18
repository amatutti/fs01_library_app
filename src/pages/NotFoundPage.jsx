import Header from '../components/Header.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Button from '../components/Button.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

// Cualquier ruta que no exista (path="*").
function NotFoundPage() {
  usePageTitle('Página no encontrada');

  return (
    <>
      <Header />
      <main className="page">
        <EmptyState title="Página no encontrada" text="La dirección que escribiste no existe.">
          <Button to="/">Volver al inicio</Button>
        </EmptyState>
      </main>
    </>
  );
}

export default NotFoundPage;
