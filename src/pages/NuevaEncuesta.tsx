import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NuevaEncuesta() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col gap-8 text-blue-100">
      <div className="flex justify-between items-center bg-blue-950/60 p-5 rounded-xl border border-blue-900/40 shadow-md shadow-blue-900/20">
        <div>
          <h1 className="text-2xl font-bold text-sky-400">
            Crear Nueva Encuesta
          </h1>
          <p className="text-blue-300/70 text-sm">
            Configura los detalles de una nueva evaluación DAMA-DMBOK
          </p>
        </div>

        <button
          onClick={() => navigate("/encuestas")}
          className="flex items-center gap-2 border border-blue-700/50 text-blue-300 hover:bg-blue-900/40 transition px-4 py-2 rounded-lg"
        >
          <ArrowLeft size={18} /> Volver
        </button>
      </div>

      <div className="bg-blue-950/60 p-6 rounded-xl border border-blue-900/40 shadow-md shadow-blue-900/10">
        <h2 className="text-lg font-semibold text-sky-300 mb-3">
          Detalles de la Encuesta
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-blue-300/80 text-sm mb-1">
              Nombre de la Encuesta *
            </label>
            <input
              type="text"
              placeholder="Ej: Evaluación Q1 2025"
              className="w-full bg-blue-900/40 border border-blue-800/50 rounded-lg px-3 py-2 text-blue-100 placeholder-blue-400/50 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-blue-300/80 text-sm mb-1">
              Responsable
            </label>
            <input
              type="text"
              placeholder="Nombre del evaluador"
              className="w-full bg-blue-900/40 border border-blue-800/50 rounded-lg px-3 py-2 text-blue-100 placeholder-blue-400/50 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-blue-300/80 text-sm mb-1">
              Plantilla Base
            </label>
            <select className="w-full bg-blue-900/40 border border-blue-800/50 rounded-lg px-3 py-2 text-blue-100 focus:outline-none focus:ring-2 focus:ring-sky-500">
              <option value="">Seleccionar...</option>
              <option value="DAMA-DMBOK v2.0">DAMA-DMBOK v2.0</option>
              <option value="Gobierno de Datos">Gobierno de Datos</option>
            </select>
          </div>

          <div>
            <label className="block text-blue-300/80 text-sm mb-1">
              Fecha de Fin
            </label>
            <input
              type="date"
              className="w-full bg-blue-900/40 border border-blue-800/50 rounded-lg px-3 py-2 text-blue-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button className="bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:from-sky-400 hover:to-blue-500 transition-all shadow-md shadow-blue-900/30">
            Guardar Encuesta
          </button>
        </div>
      </div>
    </section>
  );
}
