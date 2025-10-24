import { Bell, User, Menu } from "lucide-react";

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-slate-700 bg-slate-900 text-slate-200">
      <div className="flex items-center gap-3">
        <button
          className="md:hidden p-2 rounded hover:bg-slate-800"
          onClick={onMenuClick}
        >
          <Menu size={22} />
        </button>
        <h2 className="text-lg font-semibold">Sistema de Gestión de Encuestas</h2>
      </div>

      <div className="flex items-center gap-4">
        <Bell className="text-slate-400 hover:text-cyan-400 cursor-pointer" />
        <User className="text-slate-400 hover:text-cyan-400 cursor-pointer" />
      </div>
    </header>
  );
}
