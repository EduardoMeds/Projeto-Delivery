import React from 'react';
import { Container } from 'react-bootstrap';

const AppFooter: React.FC = () => {
  return (
    <footer className="bg-dark text-white py-3 mt-auto">
      <Container className="text-center">
        <p>&copy; {new Date().getFullYear()} Delivery App. Todos os direitos reservados.</p>
        <p>Desenvolvido por Eduardo</p>
      </Container>
    </footer>
  );
};

export default AppFooter;