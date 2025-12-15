import React from 'react';
import ReactDOM from 'react-dom/client'; // Importando o ReactDOM, necessário para renderizar a app
import App from './App'; // O componente App, que é o principal
import './index.css'; // Estilos globais (opcional)

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App /> {/* Renderizando o componente App dentro do StrictMode */}
  </React.StrictMode>
);
