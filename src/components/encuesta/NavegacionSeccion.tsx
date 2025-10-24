export default function NavegacionSeccion({
  onSiguiente,
  onAnterior,
  onGuardar,
  seccionActual,
  totalSecciones,
  completando = false,
  completada = false,
}: {
  onSiguiente: () => void;
  onAnterior: () => void;
  onGuardar: () => void;
  seccionActual: number;
  totalSecciones: number;
  completando?: boolean;
  completada?: boolean;
}) {
  const esUltima = seccionActual === totalSecciones;

  return (
    <div className="flex justify-between items-center mt-4">
      <button
        onClick={onAnterior}
        disabled={seccionActual === 1 || completando || completada}
        className="px-4 py-2 bg-blue-900 text-sky-300 rounded-lg disabled:opacity-50"
      >
        Anterior
      </button>

      <p className="text-sky-400 text-sm">
        {completada
          ? "Encuesta completada"
          : esUltima
          ? "Última sección"
          : `Sección ${seccionActual} de ${totalSecciones}`}
      </p>

      <button
        onClick={esUltima ? onGuardar : onSiguiente}
        disabled={completando || completada}
        className={`px-4 py-2 rounded-lg text-white transition-all ${
          completada
            ? "bg-green-700 cursor-not-allowed"
            : esUltima
            ? "bg-green-600 hover:bg-green-700"
            : "bg-sky-600 hover:bg-sky-700"
        } ${completando ? "opacity-60" : ""}`}
      >
        {completada
          ? "Completada"
          : completando
          ? "Guardando..."
          : esUltima
          ? "Guardar y completar"
          : "Siguiente"}
      </button>
    </div>
  );
}
