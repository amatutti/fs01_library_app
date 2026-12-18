import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.js';

// Atajo para leer la sesión: const { user, login, logout } = useAuth();
function useAuth() {
    const context = useContext(AuthContext);

    // Si es null, el componente está fuera de <AuthProvider>: error de montaje.
    if (context === null) {
        throw new Error('useAuth debe usarse dentro de <AuthProvider>');
    }

    return context;
}

export default useAuth;
