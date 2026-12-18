// COMPONENTE TEMPORAL: solo para comprobar que los contextos funcionan.
// Se borra en el paso siguiente.
import useAuth from './hooks/useAuth.js';
import useCart from './hooks/useCart.js';
import { books } from './data/books.js';

function ContextTest() {
    const auth = useAuth();
    const cart = useCart();
    const firstBook = books[0];

    function handleLogin() {
        const ok = auth.login('lector', 'lector123');
        console.log('¿Login correcto?', ok);
    }

    function handleAdd() {
        cart.addItem(firstBook);
    }

    let userText = 'Nadie ha iniciado sesión';
    if (auth.isAuthenticated) {
        userText = 'Sesión de ' + auth.user.name;
    }

    return (
        <main>
            <h1>Prueba de contextos</h1>
            <p>{userText}</p>
            <button onClick={handleLogin}>Login</button>
            <button onClick={auth.logout}>Logout</button>
            <p>Carrito: {cart.count} libros · USD {cart.total.toFixed(2)}</p>
            <button onClick={handleAdd}>Añadir «{firstBook.title}»</button>
            <button onClick={cart.clearCart}>Vaciar</button>
        </main>
    );
}

export default ContextTest;
