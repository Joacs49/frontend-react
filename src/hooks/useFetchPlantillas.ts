import { useEffect, useState } from "react";
import type { Plantilla } from "../interfaces/plantilla";
import { listarPlantillas } from "../api/encuestaApi";

export const useFetchPlantillas = () => {
  const [plantillas, setPlantillas] = useState<Plantilla[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await listarPlantillas();
        setPlantillas(data);
      } catch (err) {
        console.error("Error al obtener plantillas:", err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const filtered = plantillas.filter((p) =>
    p.nombre.toLowerCase().includes(query.toLowerCase())
  );

  return { plantillas: filtered, loading, query, setQuery };
};
