import type { Encuesta } from "./encuesta";
import type { Seccion } from "./seccion";

export interface DetalleEncuesta extends Omit<Encuesta, "plantilla"> {
  plantilla: {
    id: number;
    nombre: string;
    descripcion?: string;
    secciones: Seccion[];
  };
  plantilla_nombre: string;
  responsable_username: string;
  secciones: Seccion[];
  seccion_actual: Seccion;
}
