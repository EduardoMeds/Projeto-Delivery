// src/layouts/DefaultLayout.tsx
import React, { type ReactNode } from 'react'; // type ReactNode para type-only import
import AppNavbar from '../components/AppNavbar';
import AppFooter from '../components/AppFooter';

interface DefaultLayoutProps {
  children: ReactNode;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppNavbar />
      <main style={{ flex: 1 }}> {/* Conteúdo principal ocupa o espaço restante */}
        {children}
      </main>
      <AppFooter />
    </div>
  );
};

export default DefaultLayout;