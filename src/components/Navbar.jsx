// src/components/Navbar.jsx

import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <h1>🕹️ GameTracker</h1>
      <div className="nav-links">
        <Link to="/">Biblioteca</Link>
        <Link to="/juegos/nuevo">➕ Agregar Juego</Link>
        <Link to="/reseñas">Reseñas</Link>
        <Link to="/stats">Estadísticas</Link>
      </div>
    </nav>
  );
}

export default Navbar;