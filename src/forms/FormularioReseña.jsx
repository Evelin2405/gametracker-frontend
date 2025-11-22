// src/forms/FormularioReseña.jsx

import React, { useState, useEffect } from 'react'; // 🛑 NECESARIO: useEffect para la carga
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom'; // 🛑 NECESARIO: useParams para modo edición
import StarRating from '../components/StarRating';

const API_URL = 'http://localhost:3000/api'; 

// 🛑 RECIBE:
// 1. juegoId: Cuando se llama desde JuegoDetail (Modo Creación).
// 2. isEditing: Para forzar el modo edición (usado por el Router).
function FormularioReseña({ juegoId, onReviewSubmit, isEditing }) { 
    
    // 🛑 1. DETECCIÓN DE ID DE RESEÑA (Solo en modo edición)
    const { resenaId } = useParams(); // Usamos useParams para capturar el ID de la URL /resenas/editar/:resenaId
    const navigate = useNavigate();
    
    // 🛑 Estado único para todos los campos (Simplifica la carga de datos)
    const [formData, setFormData] = useState({
        puntuacion: 0,
        texto: '',
        autor: 'Usuario GameTRacker',
        juego: juegoId || '' // Inicializa el ID del juego si está en modo Creación
    });
    
    const [loading, setLoading] = useState(false);

    // 🛑 2. LÓGICA DE CARGA (Para el modo Edición)
    useEffect(() => {
        if (isEditing && resenaId) {
            setLoading(true);
            const fetchResena = async () => {
                try {
                    const response = await axios.get(`${API_URL}/resenas/${resenaId}`);
                    // Rellena el formulario con los datos existentes
                    setFormData(response.data); 
                    setLoading(false);
                } catch (error) {
                    console.error('Error al cargar reseña para edición:', error);
                    alert('Error al cargar la reseña. Asegúrate que el ID es correcto.');
                    setLoading(false);
                }
            };
            fetchResena();
        }
    }, [isEditing, resenaId]); // Se ejecuta si cambiamos de reseña o entramos/salimos de edición
    
    const handleRatingChange = (newRating) => {
        setFormData(prev => ({...prev, puntuacion: newRating}));
    };
    
    const handleChange = (e) => {
        setFormData(prev => ({...prev, [e.target.name]: e.target.value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        // 🛑 VALIDACIÓN GENERAL
        if (!formData.juego && !isEditing) { // Solo es error si se está creando
            console.error("Error: ID del juego no disponible.");
            alert("Error al intentar crear reseña. ID del juego no encontrado.");
            return;
        }

        if (formData.puntuacion === 0 || formData.texto.length < 5) {
            alert('Debes asignar una puntuación y escribir texto de al menos 5 caracteres.');
            return;
        }
        
        // 🛑 3. POST vs. PUT
        const url = isEditing ? `${API_URL}/resenas/${resenaId}` : `${API_URL}/resenas`;
        const method = isEditing ? 'PUT' : 'POST'; 

        try {
            await axios({
                method: method,
                url: url,
                data: formData
            });
        
            alert(`Reseña ${isEditing ? 'actualizada' : 'creada'} con éxito.`);
        
            if (onReviewSubmit && !isEditing) {
                // Si estamos creando (y hay callback), pasamos la data y limpiamos
                // onReviewSubmit(response.data); // No necesario si el padre vuelve a cargar
                setFormData(prev => ({...prev, puntuacion: 0, texto: '', autor: 'Usuario GameTRacker'})); // Limpiar
            } else if (isEditing) {
                // Si estamos editando, redirigimos a la lista general
                navigate('/reseñas'); 
            } else {
                // Si estamos creando (sin callback), redirigimos al detalle del juego
                navigate(`/juegos/${formData.juego}`); 
            }
        
        } catch (error) {
            console.error(`Error al ${isEditing ? 'actualizar' : 'crear'} reseña:`, error.response ? error.response.data : error.message);
            alert(`Error: No se pudo ${isEditing ? 'actualizar' : 'crear'} la reseña. Revisa la consola del servidor.`);
        }
    };
    
    if (loading) return <div>Cargando reseña para editar...</div>;
    
    // El formulario actualiza el título dinámicamente
    const formTitle = isEditing ? 'Editar Reseña' : `Crear Reseña para el Juego: ${juegoId || 'N/A'}`;
    
    return (
        <form onSubmit={handleSubmit} className="review-form">
            <h4>{formTitle}</h4>
            
            <h4>Tu Puntuación</h4>
            <StarRating rating={formData.puntuacion} onRatingChange={handleRatingChange} />
            
            <h4>Detalles</h4>
            <textarea
                name="texto"
                value={formData.texto}
                onChange={handleChange}
                placeholder="Escribe aquí tu reseña detallada (requerido)"
                required
            />
            <input
                type="text"
                name="autor"
                value={formData.autor}
                onChange={handleChange}
                placeholder="Autor"
            />
            
            <button type="submit">{isEditing ? 'Actualizar Reseña' : 'Enviar Reseña'}</button>
        </form>
    );
}

export default FormularioReseña;