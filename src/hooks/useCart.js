import { useContext } from 'react';
import { CartContext } from '../context/CartContext.js';

// Atajo para leer el carrito: const { items, addItem, total } = useCart();
function useCart() {
    const context = useContext(CartContext);

    if (context === null) {
        throw new Error('useCart debe usarse dentro de <CartProvider>');
    }

    return context;
}

export default useCart;
