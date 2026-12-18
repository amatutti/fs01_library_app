import { useState } from 'react';
import { AuthContext } from './AuthContext.js';
import { users } from '../data/users.js';

// Guarda quién ha iniciado sesión y ofrece login() y logout()
// a todos los componentes que estén dentro de él.
function AuthProvider({ children }) {
    // null = nadie ha iniciado sesión
    const [user, setUser] = useState(null);

    // Devuelve true si el usuario y la contraseña son correctos.
    function login(username, password) {
        let foundUser = null;

        for (const candidate of users) {
            const sameUsername = candidate.username === username;
            const samePassword = candidate.password === password;
            if (sameUsername && samePassword) {
                foundUser = candidate;
                break;
            }
        }

        if (foundUser === null) {
            return false;
        }

        // Guardamos los datos del usuario SIN la contraseña.
        const sessionUser = {
            id: foundUser.id,
            username: foundUser.username,
            name: foundUser.name,
            email: foundUser.email,
            address: foundUser.address,
            memberSince: foundUser.memberSince,
        };
        setUser(sessionUser);
        return true;
    }

    function logout() {
        setUser(null);
    }

    const isAuthenticated = user !== null;

    // Todo lo que pongamos en "value" lo podrán leer los componentes con useAuth().
    const value = {
        user: user,
        isAuthenticated: isAuthenticated,
        login: login,
        logout: logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
