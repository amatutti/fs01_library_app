import { useState } from 'react';
import { CartContext } from './CartContext.js';

// Guarda el carrito y si el panel lateral está abierto o cerrado.
// Cada elemento del carrito tiene la forma { book, quantity }.
function CartProvider({ children }) {
    const [items, setItems] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    // Añade un libro. Si ya estaba, suma 1 a la cantidad.
    // Regla de React: NUNCA se modifica el array actual; se crea uno nuevo
    // y se pasa a setItems. Así React sabe que algo cambió y vuelve a pintar.
    function addItem(book) {
        const newItems = [];
        let alreadyInCart = false;

        for (const item of items) {
            if (item.book.id === book.id) {
                const updatedItem = { book: item.book, quantity: item.quantity + 1 };
                newItems.push(updatedItem);
                alreadyInCart = true;
            } else {
                newItems.push(item);
            }
        }

        if (!alreadyInCart) {
            const newItem = { book: book, quantity: 1 };
            newItems.push(newItem);
        }

        setItems(newItems);
    }

    // Resta 1 a la cantidad. Si llega a 0, el libro sale del carrito.
    function decreaseItem(bookId) {
        const newItems = [];

        for (const item of items) {
            if (item.book.id === bookId) {
                const newQuantity = item.quantity - 1;
                if (newQuantity > 0) {
                    newItems.push({ book: item.book, quantity: newQuantity });
                }
            } else {
                newItems.push(item);
            }
        }

        setItems(newItems);
    }

    // Quita el libro del carrito, tenga la cantidad que tenga.
    function removeItem(bookId) {
        const newItems = [];

        for (const item of items) {
            if (item.book.id !== bookId) {
                newItems.push(item);
            }
        }

        setItems(newItems);
    }

    function clearCart() {
        setItems([]);
    }

    function openCart() {
        setIsOpen(true);
    }

    function closeCart() {
        setIsOpen(false);
    }

    // Valores calculados en cada render: no necesitan useState
    // porque se deducen de "items".
    let count = 0;
    let total = 0;
    for (const item of items) {
        count = count + item.quantity;
        total = total + item.book.price * item.quantity;
    }

    const value = {
        items: items,
        count: count,
        total: total,
        isOpen: isOpen,
        addItem: addItem,
        decreaseItem: decreaseItem,
        removeItem: removeItem,
        clearCart: clearCart,
        openCart: openCart,
        closeCart: closeCart,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;
