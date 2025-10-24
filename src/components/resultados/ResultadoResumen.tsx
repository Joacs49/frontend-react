import ResultadoCard from "./ResultadoCard";
import type { ResultadosResumenProps } from "../../interfaces/resultadosResumenProps.ts";

export default function ResultadoResumen({ resultados }: ResultadosResumenProps) {
  const total = resultados.length;
  const promedio =
    total > 0
      ? (resultados.reduce((sum, r) => sum + (r.puntuacion_global ?? 0), 0) / total).toFixed(1)
      : "0.0";

  const nivelMasComun = (() => {
    const conteo: Record<string, number> = {};
    resultados.forEach(r => {
      if (r.nivel_cmm_global !== null) {
        const key = `Nivel ${r.nivel_cmm_global}`;
        conteo[key] = (conteo[key] ?? 0) + 1;
      }
    });
    return Object.entries(conteo).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Sin datos";
  })();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <ResultadoCard title="Evaluaciones Completadas" value={total} subtitle="Total histórico" />
      <ResultadoCard title="Nivel Promedio" value={promedio} subtitle="Puntuación global" />
      <ResultadoCard title="CMM Más Común" value={nivelMasComun} subtitle="Definido por frecuencia" />
      <ResultadoCard title="Tendencia" value="+0.3" subtitle="vs período anterior" />
    </div>
  );
}
