import type { EncuestaHeaderProps } from "../../interfaces/encuestaHeaderProps";

export default function EncuestaHeader({ encuesta, secciones = [], progreso = 0 }: EncuestaHeaderProps) {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-xl font-bold text-white">{encuesta.nombre}</h1>

      <p className="text-white-300 text-sm">
        Estado:{' '}
        <span className="capitalize font-semibold">{encuesta.estado.replace('_', ' ')}</span>
      </p>

      <p className="text-white-300 text-sm">
        Secciones: {secciones.length}
      </p>

      <div className="w-full bg-yellow-900/40 h-2 rounded-full overflow-hidden">
        <div
          className="bg-yellow-500 h-2 transition-all"
          style={{ width: `${progreso}%` }}
        ></div>
      </div>

      <p className="text-right text-white-300 text-sm">
        {progreso}% completado
      </p>
    </div>
  );
}
