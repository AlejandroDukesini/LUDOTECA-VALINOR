import { createContext, useContext, useState } from "react";
import {
  authenticate,
  registerUser,
  readSession,
  saveSession,
  clearSession,
} from "../services/userService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  const login = async (credentials) => {
    const logged = await authenticate(credentials);
    saveSession(logged);
    setUser(logged);
    return logged;
  };

  const register = async (data) => registerUser(data);

  const logout = () => {
    clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userId: user?.id ?? null,
        isAuth: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider.");
  }
  return context;
};
