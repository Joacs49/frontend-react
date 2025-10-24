import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import SearchBar from "../components/SearchBar";
import EncuestaTable from "../components/encuesta/EncuestaTable";
import { useFetchEncuestas } from "../hooks/useFetchEncuestas";

export default function Encuestas() {
  const { encuestas, loading, query, setQuery } = useFetchEncuestas();
  const navigate = useNavigate();

  return (
    <section className="flex flex-col gap-6 text-blue-100">
      <div className="flex justify-between items-center bg-blue-950/60 p-4 rounded-xl border border-blue-900/40 shadow-md shadow-blue-900/20 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-bold text-sky-400">Encuestas</h1>
          <p className="text-blue-300/70 text-sm">
            Gestiona las instancias de evaluación
          </p>
        </div>

        <button
          onClick={() => navigate("/encuestas/nueva")}
          className="flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:from-sky-400 hover:to-blue-500 transition-all shadow-md shadow-blue-900/30"
        >
          <Plus size={18} /> Nueva Encuesta
        </button>
      </div>

      <SearchBar value={query} onChange={setQuery} />

      {loading ? (
        <p className="text-blue-300/70 text-center py-10 animate-pulse">
          Cargando encuestas...
        </p>
      ) : (
        <EncuestaTable encuestas={encuestas} />
      )}
    </section>
  );
}
