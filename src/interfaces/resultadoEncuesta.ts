import type { ResultadoSeccion } from './resultadoSeccion';

export interface ResultadoEncuesta {
  encuesta_id: number;
  puntuacion_global: number | null;
  nivel_cmm_global: number | null;
  secciones: ResultadoSeccion[];
}