import type { Pregunta } from './pregunta';

export interface Seccion {
  id: number;
  nombre: string;
  descripcion: string;
  orden: number;
  peso: number;
  preguntas: Pregunta[];
}