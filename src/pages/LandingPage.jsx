import Header from '../components/Header.jsx';
import Button from '../components/Button.jsx';
import FeaturedBooks from '../components/FeaturedBooks.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

// Vista de acceso (/).
function LandingPage() {
  usePageTitle('Bienvenido');

  return (
    <>
      <Header showLogin />
      <main className="page">
        <section className="hero">
          <p className="hero__eyebrow">Librería online</p>
          <h1 className="hero__title">Historias que se leen en papel</h1>
          <p className="hero__text">Clásicos, novedades y literatura latinoamericana a domicilio.</p>
          <div className="hero__actions">
            <Button to="/home" fullWidth>Explorar el catálogo</Button>
            <Button to="/login" variant="secondary" fullWidth>Iniciar sesión</Button>
          </div>
        </section>
        <FeaturedBooks />
      </main>
    </>
  );
}

export default LandingPage;
