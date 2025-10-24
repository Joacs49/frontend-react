import EvidenciasUploader from "./EvidenciasUploader";
import { useResponderEncuesta } from "../../hooks/useResponderEncuesta";
import type { PreguntaConRespuesta } from "../../interfaces/preguntaConRespuesta";

export default function PreguntaCard({ pregunta }: { pregunta: PreguntaConRespuesta }) {
  const { actualizarRespuesta, actualizarComentario, estadoGuardado } = useResponderEncuesta(pregunta.encuestaId);
  const estado = estadoGuardado[pregunta.id.toString()];

  return (
    <div className="bg-blue-950/60 border border-blue-900/40 rounded-xl p-5 shadow-md shadow-blue-900/20 hover:border-sky-500/40 transition-all">
      <p className="text-blue-100 font-semibold mb-3">{pregunta.texto_pregunta}</p>

      <div className="flex flex-col gap-3 mb-4">
        {pregunta.opciones.map((opcion) => (
          <label key={`${pregunta.id}-${opcion.id}-${pregunta.encuestaId}`} className="flex items-center gap-2 cursor-pointer text-sky-300">
            <input
              type="radio"
              name={`pregunta-${pregunta.id}`}
              value={opcion.puntuacion}
              onChange={() => actualizarRespuesta(pregunta.id.toString(), opcion.puntuacion)}
              className="accent-sky-500"
            />
            <span className="text-sky-200">{opcion.texto_respuesta}</span>
          </label>
        ))}
      </div>

      <textarea
        placeholder="Comentario (opcional)"
        defaultValue={pregunta.comentario}
        onChange={(e) => actualizarComentario(pregunta.id.toString(), e.target.value)}
        className="w-full bg-blue-950/60 border border-blue-900/40 text-blue-100 rounded-lg p-2 text-sm resize-none focus:outline-none focus:border-sky-500/50"
      />

      <EvidenciasUploader respuestaId={pregunta.id} />

      {estado === "pending" && <p className="text-white text-sm mt-2">Guardando...</p>}
      {estado === "ok" && <p className="text-green-400 text-sm mt-2">✔ Guardado</p>}
      {estado === "error" && <p className="text-red-400 text-sm mt-2">❌ Error al guardar</p>}
    </div>
  );
}
