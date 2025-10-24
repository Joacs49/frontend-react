import ConfiguracionGeneral from "../components/configuracion/ConfiguracionGeneral";
import ConfiguracionPuntuaciones from "../components/configuracion/ConfiguracionPuntuaciones";
import { Settings } from "lucide-react";

export default function Configuracion() {
  return (
    <section className="flex flex-col gap-10 text-blue-100">
      <div className="flex items-center gap-3 border-b border-blue-900/40 pb-3">
        <Settings size={28} className="text-sky-400" />
        <div>
          <h1 className="text-3xl font-bold text-sky-400">Configuración</h1>
          <p className="text-blue-300/70">
            Gestiona las preferencias del sistema
          </p>
        </div>
      </div>

      <ConfiguracionGeneral />
      <ConfiguracionPuntuaciones />
    </section>
  );
}
