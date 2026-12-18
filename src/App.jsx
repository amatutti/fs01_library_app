import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthProvider from './context/AuthProvider.jsx';
import CartProvider from './context/CartProvider.jsx';
import AppLayout from './components/AppLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import HomePage from './pages/HomePage.jsx';
import BookPage from './pages/BookPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Mapa de rutas de la SPA.
// Las rutas SIN "path" (AppLayout y ProtectedRoute) no añaden nada a la URL:
// solo envuelven a sus rutas hijas con un marco o con una comprobación.
function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <BrowserRouter>
                    <Routes>
                        {/* Rutas públicas sin barra inferior */}
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/login" element={<LoginPage />} />

                        {/* Rutas con el marco común (carrito + barra inferior) */}
                        <Route element={<AppLayout />}>
                            <Route path="/home" element={<HomePage />} />
                            <Route path="/books/:bookId" element={<BookPage />} />

                            {/* Rutas protegidas: solo con sesión iniciada */}
                            <Route element={<ProtectedRoute />}>
                                <Route path="/checkout" element={<CheckoutPage />} />
                                <Route path="/profile" element={<ProfilePage />} />
                            </Route>
                        </Route>

                        {/* Cualquier otra URL */}
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </BrowserRouter>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;