// src/auth/AuthContext.tsx
import React, { createContext, useState, useContext, useEffect, useCallback, type ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode'; // Importe como um objeto
import api from '../api/axiosConfig';
import type { Usuario, LoginRequest, AuthResponse, RegisterRequest } from '../types'; // type-only imports
import { useLoading } from '../context/LoadingContext'; // Para o loading global

interface AuthContextType {
  isAuthenticated: boolean;
  user: Usuario | null;
  token: string | null;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (userData: RegisterRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const { showLoading, hideLoading } = useLoading(); // Hook do contexto de loading

  const saveAuthData = useCallback((authToken: string, userData: Usuario) => {
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(authToken);
    setUser(userData);
    setIsAuthenticated(true);
  }, []);

  const clearAuthData = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        const decodedToken: any = jwtDecode(storedToken);
        // Verifica se o token não expirou
        if (decodedToken.exp * 1000 > Date.now()) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          setIsAuthenticated(true);
        } else {
          clearAuthData();
        }
      } catch (error) {
        console.error("Erro ao decodificar token ou JSON do usuário:", error);
        clearAuthData();
      }
    }
  }, [clearAuthData]);

  const login = async (credentials: LoginRequest) => {
    showLoading(); // Mostra o loading global
    try {
      const response = await api.post<AuthResponse>('/auth/login', credentials);
      const { token, usuario } = response.data;
      saveAuthData(token, usuario);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    } finally {
      hideLoading(); // Esconde o loading global
    }
  };

  const register = async (userData: RegisterRequest) => {
    showLoading(); // Mostra o loading global
    try {
      const response = await api.post<AuthResponse>('/auth/register', userData);
      const { token, usuario } = response.data;
      saveAuthData(token, usuario);
    } catch (error) {
      console.error("Register failed:", error);
      throw error;
    } finally {
      hideLoading(); // Esconde o loading global
    }
  };

  const logout = useCallback(() => {
    clearAuthData();
  }, [clearAuthData]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};