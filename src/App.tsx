import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Plantillas from "./pages/Plantillas";
import CargarPlantilla from "./pages/CargarPlantilla";
import Encuestas from "./pages/Encuestas";
import NuevaEncuesta from "./pages/NuevaEncuesta";
import Resultados from "./pages/Resultados";
import Configuracion from "./pages/Configuracion";
import ResponderEncuesta from "./pages/ResponderEncuesta";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/plantillas" element={<Plantillas />} />
        <Route path="/plantillas/cargar-plantilla" element={<CargarPlantilla />} />
        <Route path="/encuestas" element={<Encuestas />} />
        <Route path="/encuestas/nueva" element={<NuevaEncuesta />} />
        <Route path="/resultados" element={<Resultados />} />
        <Route path="/configuracion" element={<Configuracion />} />
        <Route path="/encuestas" element={<Encuestas />} />
        <Route path="/encuestas/:id/responder" element={<ResponderEncuesta />} />
      </Route>
    </Routes>
  );
}

export default App;
