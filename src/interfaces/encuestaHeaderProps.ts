import type { Encuesta } from "./encuesta";
import type { DetalleEncuesta } from "./detalleEncuesta";
import type { Seccion } from "./seccion";

export interface EncuestaHeaderProps {
  encuesta: Encuesta | DetalleEncuesta;
  secciones?: Seccion[];
  progreso?: number;
}
