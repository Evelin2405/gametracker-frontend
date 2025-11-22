// src/views/Estadisticas.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StarRating from '../components/StarRating'; // Si usas StarRating para el promedio
import LoadingSpinner from '../components/LoadingSpinner'; // Si usas un spinner

const API_URL = 'http://localhost:3000/api'; 

function Estadisticas() {
    const [stats, setStats] = useState({
        totalJuegos: 0,
        completados: 0,
        promedioResenas: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // 🛑 Llama a la nueva ruta de la API
                const response = await axios.get(`${API_URL}/juegos/stats`); 
                setStats(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error al cargar las estadísticas:', error);
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <LoadingSpinner />;

    return (
        <div className="container stats-view">
            <h2>Estadísticas de mi Experiencia Gamer 🎮</h2>
            
            <div className="stats-grid">
                
                <div className="stat-card">
                    <h3>Juegos Totales</h3>
                    {/* Muestra el valor de totalJuegos */}
                    <p>{stats.totalJuegos}</p>
                </div>
                
                <div className="stat-card">
                    <h3>Completados</h3>
                    {/* Muestra el valor de completados */}
                    <p>{stats.completados}</p>
                </div>
                
                <div className="stat-card">
                    <h3>Promedio</h3>
                    {/* Muestra la puntuación promedio (puedes usar el componente StarRating o solo texto) */}
                    <p>
                        {stats.promedioResenas > 0 ? (
                            // Muestra el promedio numérico y las estrellas
                            <>
                                {stats.promedioResenas} <StarRating rating={stats.promedioResenas} readOnly={true} />
                            </>
                        ) : (
                            // Si no hay reseñas, muestra 0 estrellas
                            <>0 ⭐</>
                        )}
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Estadisticas;