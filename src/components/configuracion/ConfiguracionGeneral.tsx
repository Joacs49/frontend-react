import ConfiguracionCard from "./ConfiguracionCard";
import { useConfiguracion } from "../../hooks/useFetchConfiguracion";

export default function ConfiguracionGeneral() {
  const {
    nombreOrg,
    emailAdmin,
    setNombreOrg,
    setEmailAdmin,
    autoSave,
    setAutoSave,
    notificaciones,
    setNotificaciones,
    guardarCambios,
  } = useConfiguracion();

  return (
    <ConfiguracionCard
      title="Configuración General"
      subtitle="Ajustes básicos del sistema"
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-1 text-sky-400">
            Nombre de la Organización
          </label>
          <input
            type="text"
            value={nombreOrg}
            onChange={(e) => setNombreOrg(e.target.value)}
            className="w-full bg-blue-950/60 border border-blue-900 rounded-lg px-3 py-2
                       text-blue-100 placeholder-blue-400/40 focus:outline-none 
                       focus:ring-1 focus:ring-sky-500 shadow-inner shadow-blue-950/50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-sky-400">
            Email del Administrador
          </label>
          <input
            type="email"
            value={emailAdmin}
            onChange={(e) => setEmailAdmin(e.target.value)}
            className="w-full bg-blue-950/60 border border-blue-900 rounded-lg px-3 py-2
                       text-blue-100 placeholder-blue-400/40 focus:outline-none 
                       focus:ring-1 focus:ring-sky-500 shadow-inner shadow-blue-950/50"
          />
        </div>

        <div className="flex flex-col gap-3 mt-4">
          <label className="flex justify-between items-center text-blue-200">
            <span>Guardado Automático</span>
            <input
              type="checkbox"
              checked={autoSave}
              onChange={() => setAutoSave(!autoSave)}
              className="accent-sky-500 scale-110"
            />
          </label>

          <label className="flex justify-between items-center text-blue-200">
            <span>Notificaciones</span>
            <input
              type="checkbox"
              checked={notificaciones}
              onChange={() => setNotificaciones(!notificaciones)}
              className="accent-sky-500 scale-110"
            />
          </label>
        </div>

        <button
          onClick={guardarCambios}
          className="mt-5 bg-gradient-to-r from-sky-600 to-blue-700 text-white font-semibold 
                     px-5 py-2 rounded-lg hover:from-sky-500 hover:to-blue-600 transition-all
                     shadow-md shadow-blue-950/40"
        >
          Guardar Cambios
        </button>
      </div>
    </ConfiguracionCard>
  );
}
