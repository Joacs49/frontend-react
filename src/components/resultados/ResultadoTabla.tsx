import type { ResultadosTablaProps } from "../../interfaces/resultadosTablaProps";

export default function ResultadosTabla({ resultados }: ResultadosTablaProps) {
  if (!resultados.length)
    return <p className="text-blue-300/70 text-center py-10">No se encontraron resultados.</p>;

  return (
    <div className="bg-blue-950/60 border border-blue-900/40 rounded-xl overflow-hidden shadow-md shadow-blue-900/20">
      <table className="w-full text-sm text-blue-100">
        <thead className="bg-blue-900/50 text-sky-400 uppercase text-left">
          <tr>
            <th className="px-4 py-3">Encuesta</th>
            <th className="px-4 py-3">Puntuación</th>
            <th className="px-4 py-3">Nivel CMM</th>
          </tr>
        </thead>
        <tbody>
          {resultados.map((r) => (
            <tr key={r.encuesta_id} className="border-t border-blue-900/40 hover:bg-blue-900/30 transition">
              <td className="px-4 py-3 font-medium text-sky-300">#{r.encuesta_id}</td>
              <td className="px-4 py-3">{r.puntuacion_global?.toFixed(1) ?? "—"}</td>
              <td className="px-4 py-3 text-blue-300">
                {r.nivel_cmm_global ? `Nivel ${r.nivel_cmm_global}` : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
