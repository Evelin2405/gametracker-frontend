import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Biblioteca from './views/Biblioteca';
import JuegoDetail from './views/JuegoDetail';
import Reseñas from './views/Reseñas';
import FormularioJuego from './forms/FormularioJuego'; 
import FormularioReseña from './forms/FormularioReseña'; // Importación necesaria para la edición
import Estadisticas from './views/Estadisticas'; // Opcional

function App() {
  return (
    <Router>
      <Navbar /> {/* Coloca el menú de navegación aquí */}
      <div className="container">
        <Routes>
          {/* Funcionalidades de Juegos */}
          <Route path="/" element={<Biblioteca />} />
          <Route path="/juegos/nuevo" element={<FormularioJuego />} />
          <Route path="/juegos/:id" element={<JuegoDetail />} />
          <Route path="/juegos/editar/:id" element={<FormularioJuego isEditing={true} />} />

          {/* Funcionalidades de Reseñas */}
          <Route path="/reseñas" element={<Reseñas />} />
             {/* RUTA DE EDICIÓN: El ':resenaId' es crucial para identificar cuál editar. */}
          <Route path="/resenas/editar/:resenaId" element={<FormularioReseña isEditing={true} />} />
          
          {/* Funcionalidades Adicionales */}
          <Route path="/stats" element={<Estadisticas />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;