import { useState } from 'react';
import { marcarEncuestaComoCompleta } from '../api/encuestaApi';

export const useEncuestaCompletada = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const completarEncuesta = async (encuestaId: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await marcarEncuestaComoCompleta(encuestaId);
      return res;
      
    } catch (err) {
      console.error('Error al completar la encuesta:', err);
      setError(err as Error);
      return null;
      
    } finally {
      setLoading(false);
    }
  };

  return { completarEncuesta, loading, error };
};
