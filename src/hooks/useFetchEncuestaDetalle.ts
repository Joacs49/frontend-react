import { useState, useEffect } from "react";
import type { DetalleEncuesta } from "../interfaces/detalleEncuesta";
import { obtenerEncuestaDetalle } from "../api/encuestaApi";

export function useFetchEncuestaDetalle(id: string) {
  const [encuesta, setEncuesta] = useState<DetalleEncuesta | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEncuesta = async () => {
      try {
        const data = await obtenerEncuestaDetalle(Number(id));
        setEncuesta(data);
      } catch (error) {
        console.error("Error al obtener encuesta:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEncuesta();
  }, [id]);

  return { encuesta, loading };
}
