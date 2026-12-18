import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// 1) Buscamos el <div id="root"> de index.html
const rootElement = document.getElementById('root');
// 2) Creamos la raíz de React sobre ese div
const root = createRoot(rootElement);
// 3) Pintamos el componente App dentro
root.render(
    <StrictMode>
        <App />
    </StrictMode>
);