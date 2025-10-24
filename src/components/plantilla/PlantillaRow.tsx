import { FileText, MoreVertical } from "lucide-react";
import type { Plantilla } from "../../interfaces/plantilla";

export default function PlantillaRow({ plantilla }: { plantilla: Plantilla }) {
  return (
    <tr className="border-b border-blue-800/20 hover:bg-blue-800/10 transition">
      <td className="px-4 py-2 flex items-center gap-2">
        <FileText className="text-sky-400" size={16} />
        <span className="text-blue-100">{plantilla.nombre}</span>
      </td>

      <td className="px-4 py-2 text-blue-200">{plantilla.descripcion}</td>

      <td className="px-4 py-2 text-center">
        <span className="text-xs border border-sky-500 px-2 py-1 rounded-md text-blue-100">
          {plantilla.version}
        </span>
      </td>

      <td className="px-4 py-2 text-center text-blue-200">
        {plantilla.secciones?.length || 0}
      </td>

      <td className="px-4 py-2 text-center text-blue-200">
        {plantilla.secciones?.reduce(
          (total, s) => total + (s.preguntas?.length || 0),
          0
        )}
      </td>

      <td className="px-4 py-2 text-center">
        <span
          className={
            plantilla.activa
              ? "text-green-400 font-medium"
              : "text-red-400 font-medium"
          }
        >
          {plantilla.activa ? "Activa" : "Inactiva"}
        </span>
      </td>

      <td className="px-4 py-2 text-center">
        <MoreVertical className="text-sky-400 cursor-pointer" size={16} />
      </td>
    </tr>
  );
}
