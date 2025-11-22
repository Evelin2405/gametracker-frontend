import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // 🛑 Importar Link para el botón de Edición
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';

// 🛑 Asegúrate de que esta URL sea correcta (puerto 3000 o 4000)
const API_URL = 'http://localhost:3000/api'; 

function Reseñas() {
  const [reseñas, setReseñas] = useState([]);
  const [loading, setLoading] = useState(true);
  // 🛑 NUEVO: Estado para el término de búsqueda
  const [searchTerm, setSearchTerm] = useState(''); 
  // 🛑 NUEVO: Estado para guardar todas las reseñas sin filtrar
  const [allReseñas, setAllReseñas] = useState([]); 

  // Función principal para obtener todas las reseñas
  const fetchAllReseñas = async () => {
    try {
      // Usamos el endpoint base, ya que el filtrado se hará en el frontend
      const response = await axios.get(`${API_URL}/resenas`); 
      setAllReseñas(response.data);
      setReseñas(response.data); // Inicialmente, mostramos todas
      setLoading(false);
    } catch (error) {
      console.error('Error al cargar las reseñas:', error);
      setLoading(false);
    }
  };
    
  // 🛑 NUEVA FUNCIÓN: Manejar la eliminación de una reseña
  const handleDelete = async (id, tituloJuego) => {
    if (window.confirm(`¿Estás seguro de eliminar la reseña de "${tituloJuego}"?`)) {
      try {
        await axios.delete(`${API_URL}/resenas/${id}`);
        // Actualizar el estado global y el estado filtrado
        const updatedList = allReseñas.filter(r => r._id !== id);
        setAllReseñas(updatedList);
        // El useEffect se encargará de actualizar setReseñas
      } catch (error) {
        console.error('Error al eliminar reseña:', error);
        alert('No se pudo eliminar la reseña.');
      }
    }
  };

  useEffect(() => {
    fetchAllReseñas();
  }, []);


  // 🛑 NUEVO useEffect para manejar la BÚSQUEDA y FILTRADO en el Frontend
  useEffect(() => {
    if (!searchTerm) {
      setReseñas(allReseñas);
      return;
    }

    const filtroLower = searchTerm.toLowerCase();

    const resenasFiltradas = allReseñas.filter(resena => {
        // 🛑 Lógica de filtrado robusta: verifica texto, autor y título del juego (si está poblado)
        const textoMatch = resena.texto?.toLowerCase().includes(filtroLower);
        const autorMatch = resena.autor?.toLowerCase().includes(filtroLower);
        // Verifica si el objeto juego existe y tiene título
        const juegoMatch = resena.juego?.titulo?.toLowerCase().includes(filtroLower); 

        return textoMatch || autorMatch || juegoMatch;
    });
    
    setReseñas(resenasFiltradas);

  }, [searchTerm, allReseñas]); // Se dispara al cambiar el término de búsqueda o la lista de reseñas

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container reseñas-view">
      <h2>Todas las Reseñas de GameTracker ({reseñas.length})</h2>
      
      {/* 🛑 NUEVO: Barra de Búsqueda */}
      <div className="search-bar">
          <input
              type="text"
              placeholder="Buscar por texto, autor o nombre del juego..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-search"
          />
      </div>

      <div className="reseñas-list">
        {reseñas.length === 0 && !searchTerm && <p>Aún no hay reseñas publicadas.</p>}
        {reseñas.length === 0 && searchTerm && <p>No se encontraron resultados para "{searchTerm}".</p>}
        
        {reseñas.map((resena) => (
          <div key={resena._id} className="resena-item">
                {/* 🛑 MEJORA: Mostrar el título del juego (asumiendo que está poblado) */}
                <h4>Juego: {resena.juego ? 
                    <Link to={`/juegos/${resena.juego._id}`}>{resena.juego.titulo}</Link> 
                    : 'Juego Eliminado'}
                </h4>

                {/* Mostrar puntuación con estrellas */}
                <StarRating rating={resena.puntuacion} readOnly={true} /> 
                
                {/* Mostrar el texto de la reseña */}
                <p className="resena-texto">"{resena.texto}"</p>
                
                <small>— {resena.autor}</small>
                
                {/* 🛑 NUEVO: Botones de editar/eliminar reseña */}
                <div className="review-actions">
                    {/* Botón de Edición (Ruta a FormularioReseña en modo edición) */}
                    <Link to={`/resenas/editar/${resena._id}`} className="btn-edit">
                        Editar
                    </Link>
                    {/* Botón de Eliminación */}
                    <button 
                        onClick={() => handleDelete(resena._id, resena.juego?.titulo || 'Reseña')} 
                        className="btn-delete"
                    >
                        Eliminar
                    </button>
                </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reseñas;