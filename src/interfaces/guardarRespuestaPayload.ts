export interface GuardarRespuestaPayload {
  encuesta_id: number;
  pregunta_id: number;
  nivel_respuesta: number;
  comentarios?: string;
}