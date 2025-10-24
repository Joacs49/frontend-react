export interface Props {
  onSiguiente: () => void;
  onAnterior: () => void;
  seccionActual: number;
  totalSecciones: number;
  onSave?: () => Promise<void> | void;
};