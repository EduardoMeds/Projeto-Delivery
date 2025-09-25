import React from 'react';
import { AuthProvider } from './auth/AuthContext';
import { LoadingProvider, useLoading } from './context/LoadingContext'; // Mantemos useLoading aqui para o overlay
import AppRoutes from './routes/AppRoutes';
import LoadingOverlay from './components/LoadingOverlay'; // Overlay ainda é global

// O AppContent agora só renderiza as rotas e o overlay, o layout cuida do resto
const AppContent: React.FC = () => {
  const { isLoading } = useLoading();
  return (
    <>
      <AppRoutes /> {/* Rotas que usarão o DefaultLayout quando aplicável */}
      <LoadingOverlay show={isLoading} />
    </>
  );
};

const App: React.FC = () => {
  return (
    <LoadingProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LoadingProvider>
  );
};

export default App;