import { useEffect, useState } from "react";
import { listarEncuestas } from "../api/encuestaApi";
import type { Encuesta } from "../interfaces/encuesta";

export function useFetchEncuestas() {
  const [encuestas, setEncuestas] = useState<Encuesta[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await listarEncuestas();
        setEncuestas(data);
      } catch (error) {
        console.error("Error cargando encuestas:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const filtered = encuestas.filter((e) =>
    e.nombre.toLowerCase().includes(query.toLowerCase())
  );

  return { encuestas: filtered, loading, query, setQuery };
}
