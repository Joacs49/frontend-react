import type { Seccion } from './seccion';

export interface Plantilla {
  id: number;
  nombre: string;
  descripcion: string;
  version: string;
  fecha_creacion: string;
  activa: boolean;
  secciones: Seccion[];
}