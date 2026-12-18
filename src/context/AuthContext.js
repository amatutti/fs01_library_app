import { createContext } from 'react';

// "Canal" por el que viaja la sesión del usuario a cualquier componente.
// Aquí solo se crea; los datos los pone AuthProvider.
export const AuthContext = createContext(null);
