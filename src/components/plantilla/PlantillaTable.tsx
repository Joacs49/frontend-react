import PlantillaRow from "./PlantillaRow";
import type { Plantilla } from "../../interfaces/plantilla";

export default function PlantillaTable({ plantillas }: { plantillas: Plantilla[] }) {
  return (
    <div className="overflow-x-auto border border-blue-800/40 rounded-lg shadow-md shadow-blue-900/30">
      <table className="min-w-full text-sm text-left text-blue-100">
        <thead className="bg-blue-950 border-b border-blue-800/40 text-sky-400 uppercase text-xs">
          <tr>
            <th className="px-4 py-2">Nombre</th>
            <th className="px-4 py-2">Descripción</th>
            <th className="px-4 py-2">Versión</th>
            <th className="px-4 py-2 text-center">Secciones</th>
            <th className="px-4 py-2 text-center">Preguntas</th>
            <th className="px-4 py-2 text-center">Estado</th>
            <th className="px-4 py-2 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="bg-blue-900/20">
          {plantillas.map((p) => (
            <PlantillaRow key={p.id} plantilla={p} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
