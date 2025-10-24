import type { PropsRecentSurveyCard } from "../../interfaces/propsRecentSurveyCard";

export default function RecentSurveyCard({ encuesta }: PropsRecentSurveyCard) {
  const estadoColor =
    encuesta.estado === "completa"
      ? "bg-green-500/20 text-green-400"
      : encuesta.estado === "en_progreso"
      ? "bg-yellow-500/20 text-white"
      : "bg-slate-600/20 text-slate-400";

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex justify-between items-center hover:border-cyan-500 transition">
      <div>
        <h4 className="font-semibold text-slate-100">{encuesta.nombre}</h4>
        <p className="text-sm text-slate-400">{encuesta.descripcion}</p>
      </div>
      <span className={`px-3 py-1 rounded-lg text-xs font-medium ${estadoColor}`}>
        {encuesta.estado.replace("_", " ").toUpperCase()}
      </span>
    </div>
  );
}
