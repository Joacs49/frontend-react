import type { Pregunta } from './pregunta';

export interface PreguntaConRespuesta extends Pregunta {
  encuestaId: string; 
  comentario?: string;
  valor?: number;
}