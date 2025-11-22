// src/views/JuegoDetail.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import FormularioReseña from '../forms/FormularioReseña';
import StarRating from '../components/StarRating';

const API_URL = 'http://localhost:3000/api';

function JuegoDetail() {
  const { id } = useParams(); // ID del juego desde la URL
  const [juego, setJuego] = useState(null);
  const [reseñas, setReseñas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar datos del juego y sus reseñas
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Obtener juego por id (GET)
        const gameRes = await axios.get(`${API_URL}/juegos/${id}`); 
        setJuego(gameRes.data);
        
        // 1. URL de Reseñas corregida (sin ñ)
        const reviewsRes = await axios.get(`${API_URL}/resenas/juego/${id}`);
        setReseñas(reviewsRes.data);
        
        setLoading(false);
      } catch (error) {
        console.error('Error al cargar detalles:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);
  
  // Añadir la nueva reseña a la lista
  const handleReviewSubmit = (newReview) => {
    setReseñas([...reseñas, newReview]);
  };

  if (loading) return <div>Cargando detalles del juego... 🎮</div>;
  if (!juego) return <div>Juego no encontrado.</div>;

  return (
    <div className="juego-detail-view">
      <div className="game-info">
        {/* 2. URL de Imagen corregida (desde el puerto raíz) */}
        {juego.portadaURL && <img src={`http://localhost:3000${juego.portadaURL}`} alt={juego.titulo} className="detail-portada" />}
        <h2>{juego.titulo}</h2>
        <p><strong>Género:</strong> {juego.genero}</p>
        <p><strong>Descripción:</strong> {juego.descripcion}</p>
      </div>

      <div className="reseñas-section">
        <h3>Reseñas ({reseñas.length})</h3>
        {reseñas.map(r => (
          <div key={r._id} className="review-item">
            <StarRating rating={r.puntuacion} onRatingChange={() => {}} />
            <p>"{r.texto}"</p>
            <small>— {r.autor}</small>
          </div>
        ))}

       <div className="add-review">
          <h3>Deja tu Reseña</h3>
          {/* 🛑 CORRECCIÓN: Pasar el ID como prop */}
          <FormularioReseña juegoId={juego._id} onReviewSubmit={handleReviewSubmit} />
        </div>
      </div>
    </div>
  );
}

export default JuegoDetail;