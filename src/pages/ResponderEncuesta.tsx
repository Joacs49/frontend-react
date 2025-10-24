import { useParams } from "react-router-dom";
import { useState } from "react";
import { useFetchEncuestaDetalle } from "../hooks/useFetchEncuestaDetalle";
import { useEncuestaCompletada } from "../hooks/useEncuestaCompletada";
import EncuestaHeader from "../components/encuesta/EncuestaHeader";
import PreguntaCard from "../components/encuesta/PreguntaCard";
import NavegacionSeccion from "../components/encuesta/NavegacionSeccion";
import type { Pregunta } from "../interfaces/pregunta";

export default function ResponderEncuesta() {
  const { id } = useParams();
  const { encuesta, loading } = useFetchEncuestaDetalle(id!);
  const { completarEncuesta, loading: completando } = useEncuestaCompletada();
  const [indiceSeccion, setIndiceSeccion] = useState(0);
  const [completada, setCompletada] = useState(false);

  if (loading)
    return (
      <p className="text-sky-300 text-center py-10 animate-pulse">
        Cargando encuesta...
      </p>
    );

  if (!encuesta)
    return (
      <p className="text-red-400 text-center py-10">
        No se encontró la encuesta.
      </p>
    );

  const secciones = encuesta.plantilla.secciones;
  const seccionActual = secciones[indiceSeccion];

  const irSiguiente = () => {
    if (indiceSeccion < secciones.length - 1)
      setIndiceSeccion((prev) => prev + 1);
  };

  const irAnterior = () => {
    if (indiceSeccion > 0) setIndiceSeccion((prev) => prev - 1);
  };

  const handleGuardarFinal = async () => {
    if (!id) return;
    const res = await completarEncuesta(Number(id));
    if (res?.estado === "completada") setCompletada(true);
  };

  return (
    <div className="flex gap-6 text-blue-100 bg-blue-950/80 min-h-screen p-8">
      <aside className="w-80 bg-blue-950/60 border border-blue-900/40 rounded-xl p-4 shadow-md shadow-blue-900/20">
        <EncuestaHeader encuesta={encuesta} />
      </aside>

      <div className="flex-1 flex flex-col gap-6 bg-blue-950/40 p-6 rounded-xl border border-blue-900/40 shadow-md shadow-blue-900/20">
        <h2 className="text-xl font-bold text-sky-400">
          {seccionActual.nombre}
        </h2>

        {seccionActual.preguntas.map((p: Pregunta) => (
          <PreguntaCard
            key={p.id}
            pregunta={{ ...p, encuestaId: String(encuesta.id) }}
          />
        ))}

        <NavegacionSeccion
          onSiguiente={irSiguiente}
          onAnterior={irAnterior}
          onGuardar={handleGuardarFinal}
          seccionActual={indiceSeccion + 1}
          totalSecciones={secciones.length}
          completando={completando}
          completada={completada}
        />
      </div>
    </div>
  );
}
