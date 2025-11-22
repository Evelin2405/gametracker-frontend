// src/components/JuegoCard.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/JuegoCard.css';

// La URL base del API (para llamadas REST)
const API_URL = 'http://localhost:3000/api'; 
// La URL base del servidor (para archivos estáticos)
const SERVER_URL = 'http://localhost:3000/uploads'; 

function JuegoCard({ juego, onDelete }) { // onDelete es un callback para actualizar la UI de la Biblioteca
  
  const handleDelete = async () => {
    if (window.confirm(`¿Estás seguro de eliminar ${juego.titulo}?`)) {
      try {
        // Usamos API_URL para la llamada REST (DELETE)
        await axios.delete(`${API_URL}/juegos/${juego._id}`);
        onDelete(juego._id); // 🛑 LLAMA AL CALLBACK: Notifica a la Biblioteca que actualice su estado/lista
      } catch (error) {
        console.error('Error al eliminar el juego:', error);
        alert('Hubo un error al eliminar el juego.');
      }
    }
  };
    
    // Define la fuente de la imagen (normaliza varios formatos que puede devolver el backend)
    const raw = juego.portadaURL || '';
    let imageUrl = '/default-placeholder.jpg'; // debe existir en /public

    if (raw) {
        // Si ya viene como URL completa
        if (/^https?:\/\//i.test(raw)) {
            imageUrl = raw;
        } else {
            // Quitar slashes sobrantes y evitar duplicar /uploads
            const clean = raw.replace(/^\/+/, '');
            // Si la ruta ya incluye uploads o es solo nombre de archivo, anteponer SERVER_URL
            imageUrl = `${SERVER_URL.replace(/\/$/, '')}/${clean}`;
        }
    }

    // Depuración: mostrar en consola para confirmar valor real
    console.log('Juego:', juego._id, 'portadaURL:', juego.portadaURL, 'imageUrl:', imageUrl);

  return (
    <div className="juego-card">
        {/* 🛑 Contenedor de la Imagen para aplicar estilos más controlados */}
        <div className="card-image-container">
            {juego.portadaURL ? (
              <img 
                  src={imageUrl} 
                  alt={`Portada de ${juego.titulo}`} 
                  className="card-portada" 
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/default-placeholder.jpg'; }}
              />
            ) : (
                <div className="card-portada placeholder">Sin Imagen</div>
            )}
        </div>
        
        <div className="card-info">
          <h3>{juego.titulo}</h3>
          <p>Género: **{juego.genero}**</p>
          
          <div className="card-actions">
            {/* Enlace a la vista de detalle */}
            <Link to={`/juegos/${juego._id}`} className="btn-details">Ver Detalles</Link>
            
            {/* Enlace a la edición */}
            <Link to={`/juegos/editar/${juego._id}`} className="btn-edit">Editar</Link>
            
            {/* Botón que ejecuta la lógica de eliminación */}
            <button onClick={handleDelete} className="btn-delete">Eliminar</button> 
          </div>
        </div>
    </div>
  );
}

export default JuegoCard;