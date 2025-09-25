// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css'; // Estilos CSS globais e customizados
import 'bootstrap/dist/css/bootstrap.min.css'; // Importe o CSS do Bootstrap

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);