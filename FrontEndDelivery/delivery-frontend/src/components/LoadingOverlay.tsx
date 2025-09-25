import React from 'react';
import { Spinner } from 'react-bootstrap';

interface LoadingOverlayProps {
  show: boolean;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ show }) => {
  if (!show) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        flexDirection: 'column',
        color: 'white',
      }}
    >
      <Spinner animation="border" role="status" variant="light" className="mb-3" />
      <span>Carregando...</span>
    </div>
  );
};

export default LoadingOverlay;