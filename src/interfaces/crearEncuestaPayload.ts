export interface CrearEncuestaPayload {
  plantilla: number;
  nombre: string;
  descripcion?: string;
  responsable: number;
  fecha_inicio: string;
  fecha_fin: string;
  estado: 'borrador' | 'en_progreso' | 'completa';
}