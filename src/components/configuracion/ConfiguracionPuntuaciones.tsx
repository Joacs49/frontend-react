import ConfiguracionCard from "./ConfiguracionCard";
import { useConfiguracion } from "../../hooks/useFetchConfiguracion";

export default function ConfiguracionPuntuaciones() {
  const { niveles, setNivel, guardarNiveles } = useConfiguracion();

  return (
    <ConfiguracionCard
      title="Configuración de Puntuaciones"
      subtitle="Valores por defecto para nuevas plantillas"
    >
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-5">
        {niveles.map((nivel, i) => (
          <div key={i}>
            <label className="block text-sm mb-1 text-sky-400">
              Nivel {i + 1}
            </label>
            <input
              type="number"
              step="0.5"
              min="0.5"
              max="5.0"
              value={nivel}
              onChange={(e) => setNivel(i, parseFloat(e.target.value))}
              className="w-full bg-blue-950/60 border border-blue-900 rounded-lg px-2 py-1
                         text-blue-100 focus:outline-none focus:ring-1 focus:ring-sky-500
                         shadow-inner shadow-blue-950/50"
            />
          </div>
        ))}
      </div>

      <p className="text-sm text-blue-300/70 mb-3">
        Rango permitido: 0.5 a 5.0 (incrementos de 0.5)
      </p>

      <button
        onClick={guardarNiveles}
        className="bg-gradient-to-r from-sky-600 to-blue-700 text-white font-semibold 
                   px-5 py-2 rounded-lg hover:from-sky-500 hover:to-blue-600 transition-all
                   shadow-md shadow-blue-950/40"
      >
        Guardar Configuración
      </button>
    </ConfiguracionCard>
  );
}
