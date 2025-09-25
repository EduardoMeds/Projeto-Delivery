// src/routes/AppRoutes.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import PedidosPage from '../pages/PedidosPage';
import { useAuth } from '../auth/AuthContext';
import DefaultLayout from '../layouts/DefaultLayout'; // Importe o layout

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* Usando o DefaultLayout para as rotas autenticadas */}
        <Route
          path="/pedidos"
          element={
            <PrivateRoute>
              <DefaultLayout> {/* Envolve a página com o layout */}
                <PedidosPage />
              </DefaultLayout>
            </PrivateRoute>
          }
        />
        {/* Rota padrão: redireciona para pedidos se logado, senão para login */}
        <Route path="/" element={<Navigate to="/pedidos" replace />} />
        {/* Capturar rotas não encontradas */}
        <Route path="*" element={<p>404 - Página Não Encontrada</p>} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;