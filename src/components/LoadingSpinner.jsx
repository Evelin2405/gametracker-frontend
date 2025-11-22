// src/components/LoadingSpinner.jsx

import React from 'react';

function LoadingSpinner() {
  // Puedes usar un div con CSS para crear un spinner o un ícono simple
  return (
    <div className="loading-spinner">
      <p>Cargando datos... ⏳</p>
      {/* Aquí va el CSS o SVG que crea el efecto de spinner.
        Ejemplo: puedes añadir una clase 'spinner' y definirla en tu CSS
      */}
      <div className="spinner"></div> 
    </div>
  );
}

export default LoadingSpinner;