import Header from '../components/Header.jsx';
import LoginForm from '../components/LoginForm.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

// Vista de inicio de sesión (/login). No hay registro: los usuarios ya existen.
function LoginPage() {
  usePageTitle('Iniciar sesión');

  return (
    <>
      <Header title="Iniciar sesión" showBack />
      <main className="page page--narrow">
        <h2 className="section-title">Accede a tu cuenta</h2>
        <LoginForm />
      </main>
    </>
  );
}

export default LoginPage;
