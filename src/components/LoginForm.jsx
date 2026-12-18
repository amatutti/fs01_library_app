import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button.jsx';
import useAuth from '../hooks/useAuth.js';

// Formulario de inicio de sesión. Si es correcto → /profile (lo pide el enunciado).
function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const auth = useAuth();
  const navigate = useNavigate();

  function handleUsernameChange(event) {
    setUsername(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  function handleSubmit(event) {
    // Evita que el navegador recargue la página al enviar el formulario
    event.preventDefault();

    const ok = auth.login(username.trim(), password);
    if (ok) {
      navigate('/profile');
    } else {
      setError('Usuario o contraseña incorrectos.');
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="form__field">
        <span>Usuario</span>
        <input type="text" value={username} onChange={handleUsernameChange} autoComplete="username" required />
      </label>

      <label className="form__field">
        <span>Contraseña</span>
        <input type="password" value={password} onChange={handlePasswordChange} autoComplete="current-password" required />
      </label>

      {error && <p className="form__error" role="alert">{error}</p>}

      <Button type="submit" fullWidth>Entrar</Button>

      <p className="form__hint">Usuario de prueba: <strong>lector</strong> / <strong>lector123</strong></p>
    </form>
  );
}

export default LoginForm;
