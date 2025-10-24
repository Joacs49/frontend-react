import type { OpcionRespuesta } from "./opcionRespuesta";

export interface Pregunta {
  id: number;
  codigo: string;
  texto_pregunta: string;
  descripcion: string;
  peso: number;
  orden: number;
  opciones: OpcionRespuesta[];
}