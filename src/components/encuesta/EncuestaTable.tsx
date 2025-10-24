import { useState, useRef, useEffect } from "react";
import { MoreVertical } from "lucide-react";
import type { EncuestaTableProps } from "../../interfaces/encuestaTableProps";
import { useNavigate } from "react-router-dom";

export default function EncuestaTable({ encuestas }: EncuestaTableProps) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const navigate = useNavigate();

  const menuRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!encuestas.length)
    return (
      <p className="text-blue-300/70 text-center py-10">
        No se encontraron encuestas.
      </p>
    );

  const formatEstado = (estado: string): string => {
    const texto = estado.replace(/_/g, " ");
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  };

  const handleAction = (id: number, action: string) => {
    setOpenMenuId(null);
    switch (action) {
      case "responder":
        navigate(`/encuestas/${id}/responder`);
        break;
      case "detalles":
        navigate(`/encuestas/${id}/detalles`);
        break;
      case "eliminar":
        if (confirm("¿Seguro que deseas eliminar esta encuesta?")) {
          console.log("Eliminando encuesta:", id);
        }
        break;
    }
  };

  return (
    <div className="relative bg-blue-950/60 border border-blue-900/40 rounded-xl shadow-md shadow-blue-900/20 overflow-x-auto">
      <table className="w-full text-sm text-blue-100 relative z-0">
        <thead className="bg-blue-900/50 text-sky-400 uppercase text-left">
          <tr>
            <th className="px-4 py-3">Nombre</th>
            <th className="px-4 py-3">Plantilla</th>
            <th className="px-4 py-3">Responsable</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3">Fecha Fin</th>
            <th className="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {encuestas.map((e) => (
            <tr
              key={e.id}
              className="border-t border-blue-900/40 hover:bg-blue-900/30 transition relative"
            >
              <td className="px-4 py-3 font-medium text-sky-300">{e.nombre}</td>
              <td className="px-4 py-3">{e.plantilla}</td>
              <td className="px-4 py-3">{e.responsable}</td>
              <td className="px-4 py-3 text-sky-400">{formatEstado(e.estado)}</td>
              <td className="px-4 py-3 text-blue-300">{e.fecha_fin}</td>

              <td className="px-4 py-3 text-center relative">
                <button
                  onClick={() =>
                    setOpenMenuId(openMenuId === e.id ? null : e.id)
                  }
                  className="p-2 rounded-full hover:bg-blue-900/50 transition"
                >
                  <MoreVertical className="w-5 h-5 text-sky-400" />
                </button>

                {openMenuId === e.id && (
                  <div
                    ref={menuRef}
                    className="absolute right-8  z-[9999] w-44 bg-blue-950 border border-blue-800 rounded-lg shadow-lg shadow-blue-900/40 text-sm"
                    style={{ position: "fixed" }}
                  >
                    <button
                      onClick={() => navigate(`/encuestas/${e.id}/responder`)}
                      className="block w-full text-left px-4 py-2 hover:bg-blue-900/60 text-sky-300"
                    >
                      Responder
                    </button>
                    <button
                      onClick={() => handleAction(e.id, "detalles")}
                      className="block w-full text-left px-4 py-2 hover:bg-blue-900/60 text-sky-300"
                    >
                      Ver detalles
                    </button>
                    <button
                      onClick={() => handleAction(e.id, "eliminar")}
                      className="block w-full text-left px-4 py-2 hover:bg-red-900/60 text-red-400"
                    >
                      Eliminar
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
