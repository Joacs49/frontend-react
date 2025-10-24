import { useEffect, useCallback, useState } from "react";
import { guardarRespuesta } from "../api/encuestaApi";
import type { GuardarRespuestaPayload } from "../interfaces/guardarRespuestaPayload";

export const useResponderEncuesta = (encuestaId: string) => {
  const [respuestas, setRespuestas] = useState<Record<string, number>>({});
  const [comentarios, setComentarios] = useState<Record<string, string>>({});
  const [estadoGuardado, setEstadoGuardado] = useState<Record<string, "ok" | "error" | "pending">>({});

  const guardarRespuestaIndividual = useCallback(
    async (preguntaId: string) => {
      const nivel = respuestas[preguntaId];
      if (nivel == null) return;

      setEstadoGuardado((prev) => ({ ...prev, [preguntaId]: "pending" }));

      const payload: GuardarRespuestaPayload = {
        encuesta_id: Number(encuestaId),
        pregunta_id: Number(preguntaId),
        nivel_respuesta: nivel,
        comentarios: comentarios[preguntaId] || "",
      };

      try {
        await guardarRespuesta(payload);
        setEstadoGuardado((prev) => ({ ...prev, [preguntaId]: "ok" }));
      } catch (err) {
        console.error(`Error al guardar respuesta para pregunta ${preguntaId}`, err);
        setEstadoGuardado((prev) => ({ ...prev, [preguntaId]: "error" }));
      }
    },
    [encuestaId, respuestas, comentarios]
  );

  const actualizarRespuesta = (preguntaId: string, nivel: number) => {
    setRespuestas((prev) => ({ ...prev, [preguntaId]: nivel }));
    guardarRespuestaIndividual(preguntaId);
  };

  const actualizarComentario = (preguntaId: string, comentario: string) => {
    setComentarios((prev) => ({ ...prev, [preguntaId]: comentario }));
  };

  const guardarTodas = async () => {
    const promises = Object.keys(respuestas).map((preguntaId) =>
      guardarRespuestaIndividual(preguntaId)
    );
    await Promise.all(promises);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      Object.keys(respuestas).forEach((preguntaId) => {
        guardarRespuestaIndividual(preguntaId);
      });
    }, 30000);
    return () => clearInterval(interval);
  }, [respuestas, guardarRespuestaIndividual]);

  return {
    respuestas,
    comentarios,
    estadoGuardado,
    actualizarRespuesta,
    actualizarComentario,
    guardarTodas,
  };
};
