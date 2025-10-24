import { Home, FileText, ListChecks, BarChart2, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: FileText, label: "Plantillas", path: "/plantillas" },
  { icon: ListChecks, label: "Encuestas", path: "/encuestas" },
  { icon: BarChart2, label: "Resultados", path: "/resultados" },
  { icon: Settings, label: "Configuración", path: "/configuracion" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-200 border-r border-slate-700 hidden md:flex flex-col">
      <div className="px-6 py-4 border-b border-slate-700">
        <h1 className="text-xl font-bold text-cyan-400">DAMA Survey</h1>
        <p className="text-xs text-slate-400">DAMA-DMBOK Maturity</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? "bg-cyan-500 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-cyan-400"
              }`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
