// src/forms/FormularioJuego.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom'; 

const API_URL = 'http://localhost:3000/api'; // Asegúrate de que esta URL sea correcta

function FormularioJuego({ isEditing = false }) {
  const [formData, setFormData] = useState({ titulo: '', descripcion: '', genero: '' });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  // Lógica para cargar datos del juego si estamos en modo edición
  useEffect(() => {
    if (isEditing && id) {
      axios.get(`${API_URL}/juegos/${id}`) 
        .then(response => {
          setFormData({
            titulo: response.data.titulo,
            descripcion: response.data.descripcion,
            genero: response.data.genero,
          });
        })
        .catch(error => console.error('Error al cargar juego:', error));
    }
  }, [isEditing, id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = new FormData();
    
    // ** 🛑 CORRECCIÓN CRÍTICA AQUÍ 🛑 **
    // Reemplazamos el bucle for...in con llamadas explícitas
    // para asegurar que los campos de texto lleguen a req.body
    data.append('titulo', formData.titulo); 
    data.append('descripcion', formData.descripcion);
    data.append('genero', formData.genero);

    if (file) {
      // Nombre que coincide con Multer.js ('portada')
      data.append('portada', file); 
    }

    // (Opcional) Debugging: Imprime los datos que se enviarán
    console.log('--- FormData que se envía ---');
    for (const pair of data.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
    }
    console.log('------------------------------');

    try {
      if (isEditing) {
        // Editar Juegos (PUT/PATCH)
        await axios.put(`${API_URL}/juegos/${id}`, data); 
        alert('Juego editado con éxito.');
      } else {
        // Crear Juego (POST)
        await axios.post(`${API_URL}/juegos/`, data); 
        alert('Juego creado con éxito.');
      }
      navigate('/'); // Redirigir a la biblioteca
    } catch (error) {
      // Usamos error.response.data para ver el mensaje del backend
      console.error('Error:', error.response.data);
      alert(`Error al guardar el juego: ${error.response.data.details || error.message}`);
    }
  };

  return (
    <div className="form-container">
      <h2>{isEditing ? 'Editar Juego' : 'Nuevo Juego'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="titulo" value={formData.titulo} onChange={handleChange} placeholder="Título" required />
        <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} placeholder="Descripción" required />
        <input type="text" name="genero" value={formData.genero} onChange={handleChange} placeholder="Género" required />
        
        {/* Input para la imagen (portadaURL) */}
        <label>Portada (Opcional si editas):</label>
        <input type="file" name="portada" onChange={handleFileChange} accept="image/*" /> 

        <button type="submit">{isEditing ? 'Actualizar' : 'Crear Juego'}</button>
      </form>
    </div>
  );
}

export default FormularioJuego;