import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import JuegoCard from '../components/JuegoCard'; 

// 🛑 IMPORTANTE: Asegúrate de que esta URL sea la correcta (4000 si usaste 4000 en server.js)
const API_URL = 'http://localhost:3000/api'; 

function Biblioteca() {
  const [juegos, setJuegos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(''); // 🔎 Estado para el campo de búsqueda
  const [allJuegos, setAllJuegos] = useState([]); // 📚 Guardar todos los juegos sin filtrar

  // Función para obtener todos los juegos de la API
  const fetchAllJuegos = async () => {
    try {
      const response = await axios.get(`${API_URL}/juegos`); 
      setAllJuegos(response.data); 
      setJuegos(response.data); 
      setLoading(false);
    } catch (error) {
      console.error('Error al cargar la biblioteca:', error);
      setLoading(false);
    }
  };
  
  // Función que se ejecuta cada vez que 'searchTerm' cambia
  useEffect(() => {
    // Si la búsqueda está vacía, mostramos todos los juegos
    if (!searchTerm) {
      setJuegos(allJuegos);
      return;
    }

    // 🛑 CORRECCIÓN CLAVE: Lógica de filtrado en el frontend
    const filtroLower = searchTerm.toLowerCase();

    const filtered = allJuegos.filter(juego => {
        
        // 🛑 APLICACIÓN DE VERIFICACIÓN DE SEGURIDAD (Operador Ternario)
        // Solo intenta llamar a toLowerCase() si la propiedad existe.
        const tituloMatch = juego.titulo 
                            ? juego.titulo.toLowerCase().includes(filtroLower) 
                            : false;
        
        const generoMatch = juego.genero 
                            ? juego.genero.toLowerCase().includes(filtroLower) 
                            : false;
        
        return tituloMatch || generoMatch;
    });
    
    setJuegos(filtered);

  }, [searchTerm, allJuegos]); 

  // Carga inicial de la data
  useEffect(() => {
    fetchAllJuegos();
  }, []);

  // Función pasada al JuegoCard para actualizar la lista después de eliminar
  const handleGameDelete = (deletedId) => {
    const updatedList = allJuegos.filter(j => j._id !== deletedId);
    setAllJuegos(updatedList); 
    // setJuegos se actualizará automáticamente gracias al useEffect
  };

  if (loading) return <div className="loading-message">Cargando biblioteca... ⏳</div>;

  return (
    <div className="biblioteca-view">
      <div className="header-controls">
        <h2>Mi Colección de Juegos ({juegos.length})</h2>
        
        {/* ➕ Botón para Agregar Nuevo Juego */}
        <Link to="/crear" className="btn-crear">
          + Agregar Juego
        </Link>
      </div>

      <div className="search-bar">
        {/* 🔎 Input de Búsqueda */}
        <input
          type="text"
          placeholder="Buscar por título o género..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-search"
        />
      </div>

      <div className="juegos-grid">
        {juegos.length === 0 && !searchTerm && <p>No tienes juegos en tu biblioteca. ¡Agrega uno!</p>}
        {juegos.length === 0 && searchTerm && <p>No se encontraron juegos para "{searchTerm}".</p>}
        
        {juegos.map((juego) => (
          <JuegoCard key={juego._id} juego={juego} onDelete={handleGameDelete} /> 
        ))}
      </div>
    </div>
  );
}

export default Biblioteca;