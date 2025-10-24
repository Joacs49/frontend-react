import { useEffect, useState } from "react";
import type { Encuesta } from "../interfaces/encuesta";
import type { Plantilla } from "../interfaces/plantilla";
import { listarPlantillas, listarEncuestas, obtenerPromedioCMM } from "../api/encuestaApi";

export const useFetchDashboardData = () => {
  const [plantillas, setPlantillas] = useState<Plantilla[]>([]);
  const [encuestas, setEncuestas] = useState<Encuesta[]>([]);
  const [loading, setLoading] = useState(true);
  const [promedioCMM, setPromedioCMM] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [plantillasData, encuestasData, promedioData] = await Promise.all([
          listarPlantillas(),
          listarEncuestas(),
          obtenerPromedioCMM(),
        ]);
        setPlantillas(plantillasData);
        setEncuestas(encuestasData);
        setPromedioCMM(promedioData.promedio_cmm);
      } catch (err) {
        console.error("Error cargando datos del dashboard", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { plantillas, encuestas, promedioCMM, loading };
};
