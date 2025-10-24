import { useEffect, useState } from "react";
import type { ResultadoEncuesta } from "../interfaces/resultadoEncuesta";
import { obtenerTodosLosResultados } from "../api/encuestaApi";

export function useResultados() {
  const [resultados, setResultados] = useState<ResultadoEncuesta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResultados = async () => {
      try {
        const data = await obtenerTodosLosResultados();
        setResultados(data);
      } catch (err) {
        console.error(err);
        setError("Error al obtener los resultados");
      } finally {
        setLoading(false);
      }
    };

    fetchResultados();
  }, []);

  return { resultados, loading, error };
}
