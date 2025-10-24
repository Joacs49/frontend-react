import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import PlantillaTable from "../components/plantilla/PlantillaTable";
import { useFetchPlantillas } from "../hooks/useFetchPlantillas";
import { Plus } from "lucide-react";

export default function Plantillas() {
  const { plantillas, loading, query, setQuery } = useFetchPlantillas();
  const navigate = useNavigate();

  return (
    <section className="flex flex-col gap-6 text-blue-100">
      <div className="flex justify-between items-center bg-blue-950/60 p-4 rounded-xl border border-blue-900/40 shadow-md shadow-blue-900/20 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-bold text-sky-400">
            Plantillas de Encuesta
          </h1>
          <p className="text-blue-300/70 text-sm">
            Gestiona las plantillas base para tus evaluaciones DAMA-DMBOK
          </p>
        </div>

        <button
          onClick={() => navigate("/plantillas/cargar-plantilla")}
          className="flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:from-sky-400 hover:to-blue-500 transition-all shadow-md shadow-blue-900/30"
        >
          <Plus size={18} /> Cargar Plantilla
        </button>
      </div>

      <SearchBar value={query} onChange={setQuery} />

      {loading ? (
        <p className="text-blue-300/70 text-center py-10 animate-pulse">
          Cargando...
        </p>
      ) : (
        <PlantillaTable plantillas={plantillas} />
      )}
    </section>
  );
}
