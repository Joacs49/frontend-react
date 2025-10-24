import api from './api';
import type { Plantilla } from '../interfaces/plantilla';
import type { Encuesta } from '../interfaces/encuesta';
import type { CrearEncuestaPayload } from '../interfaces/crearEncuestaPayload';
import type { GuardarRespuestaPayload } from '../interfaces/guardarRespuestaPayload';
import type { SubirEvidenciaFormData } from '../interfaces/subirEvidenciaFormData';
import type { ResultadoEncuesta } from '../interfaces/resultadoEncuesta';
import type { ActualizarPuntuacionPayload } from '../interfaces/actualizarPuntuacionPayload';
import type { OpcionRespuesta } from '../interfaces/opcionRespuesta';
import type { Evidencia } from '../interfaces/evidencia';
import type { PromedioCMMResponse } from '../interfaces/promedioCMMResponse';
import type { DetalleEncuesta } from '../interfaces/detalleEncuesta';

export const cargarPlantillaExcel = async (
  archivo: File,
  nombre: string,
  version: string = '1.0'
): Promise<{ mensaje: string; plantilla_id: number; nombre: string }> => {
  const formData = new FormData();
  formData.append('archivo', archivo);
  formData.append('nombre', nombre);
  formData.append('version', version);

  return api('/plantillas/cargar/', {
    method: 'POST',
    body: formData,
  });
};

export const listarPlantillas = async (): Promise<Plantilla[]> => {
  return api('/plantillas/', { method: 'GET' });
};

export const crearEncuesta = async (data: CrearEncuestaPayload): Promise<Encuesta> => {
  return api('/encuestas/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const listarEncuestas = async (): Promise<Encuesta[]> => {
  return api("/encuestas/listar/", { method: "GET" });
};

export const obtenerEncuestas = async (encuestaId: number): Promise<Encuesta> => {
  return api(`/encuestas/${encuestaId}/`, { method: 'GET' });
};

export const obtenerEncuestaDetalle = async (id: number): Promise<DetalleEncuesta> => {
  return api(`/encuestas/${id}/`, { method: 'GET' });
};

export const guardarRespuesta = async (data: GuardarRespuestaPayload): Promise<{ mensaje: string }> => {
  return api('/respuestas/guardar/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const guardarRespuestaIndividual = async (payload: GuardarRespuestaPayload): Promise<void> => {
  await api('/respuestas/guardar/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};

export const subirEvidencia = async (data: SubirEvidenciaFormData): Promise<Evidencia> => {
  const formData = new FormData();
  formData.append('respuesta_id', data.respuesta_id.toString());
  formData.append('archivo', data.archivo);
  if (data.descripcion) formData.append('descripcion', data.descripcion);

  return api('/evidencias/subir/', {
    method: 'POST',
    body: formData,
  });
};

export const obtenerResultados = async (encuestaId: number): Promise<ResultadoEncuesta> => {
  return api(`/resultados/${encuestaId}/`, { method: 'GET' });
};

export const obtenerTodosLosResultados = async (): Promise<ResultadoEncuesta[]> => {
  return api('/resultados/', { method: 'GET' });
};

export const actualizarPuntuacion = async (
  opcionId: number,
  data: ActualizarPuntuacionPayload
): Promise<OpcionRespuesta> => {
  return api(`/opciones/${opcionId}/puntuacion/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const obtenerPromedioCMM = async (): Promise<PromedioCMMResponse> => {
  return api('/estadisticas/promedio-cmm/', { method: "GET" });
};

export const marcarEncuestaComoCompleta = async (encuestaId: number): Promise<{ mensaje: string; estado: string }> => {
  return api(`/encuestas/${encuestaId}/completar/`, {
    method: 'PATCH',
  });
};
