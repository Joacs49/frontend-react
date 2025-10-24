import { useState, useMemo } from "react";
import { useResultados } from "../hooks/useFetchResultados";
import SearchBar from "../components/SearchBar";
import ResultadosResumen from "../components/resultados/ResultadoResumen";
import ResultadosTabla from "../components/resultados/ResultadoTabla";

export default function ResultadosPage() {
  const { resultados, loading, error } = useResultados();
  const [query, setQuery] = useState("");

  const resultadosFiltrados = useMemo(() => {
    const q = query.toLowerCase().trim();
    return resultados.filter((r) =>
      r.encuesta_id.toString().includes(q) ||
      r.secciones.some((s) => s.nombre.toLowerCase().includes(q))
    );
  }, [query, resultados]);

  if (loading)
    return <p className="text-blue-300 text-center py-10">Cargando resultados...</p>;
  if (error)
    return <p className="text-red-400 text-center py-10">{error}</p>;

  return (
    <section className="flex flex-col gap-6 text-blue-100">
      <div className="flex justify-between items-center bg-blue-950/60 p-4 rounded-xl border border-blue-900/40 shadow-md shadow-blue-900/20 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-bold text-sky-400">
            Resultados y Reportes
          </h1>
          <p className="text-blue-300/70 text-sm">
            Analiza los resultados de las evaluaciones completadas
          </p>
        </div>
      </div>

      <SearchBar value={query} onChange={setQuery}/>

      <ResultadosResumen resultados={resultadosFiltrados} />

      <ResultadosTabla resultados={resultadosFiltrados} />
    </section>
  );
}
