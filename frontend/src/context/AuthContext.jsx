import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentAdmin, loginAdmin } from "../api/authApi";

const AuthContext = createContext(null);

const TOKEN_KEY = "craftnest_admin_token";
const USER_KEY = "craftnest_admin_user";

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem(TOKEN_KEY) || null;
  });

  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const isAuthenticated = Boolean(token && admin);

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        if (!token) {
          setIsAuthLoading(false);
          return;
        }

        const response = await getCurrentAdmin();

        setAdmin(response.user);
        localStorage.setItem(USER_KEY, JSON.stringify(response.user));
      } catch (error) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken(null);
        setAdmin(null);
      } finally {
        setIsAuthLoading(false);
      }
    };

    verifyAdmin();
  }, [token]);

  const login = async (email, password) => {
    const response = await loginAdmin({ email, password });

    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));

    setToken(response.token);
    setAdmin(response.user);

    return response;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    setToken(null);
    setAdmin(null);
  };

  const value = {
    admin,
    token,
    isAuthenticated,
    isAuthLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}