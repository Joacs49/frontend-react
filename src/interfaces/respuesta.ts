import type { Evidencia } from './evidencia';

export interface Respuesta {
  id: number;
  pregunta: number;
  nivel_respuesta: number;
  comentarios: string;
  evidencias: Evidencia[];
}