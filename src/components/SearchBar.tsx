import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-2 bg-blue-950 border border-blue-800/40 rounded-lg px-3 py-2 shadow-md shadow-blue-900/30">
      <Search className="text-sky-400" size={18} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar"
        className="bg-transparent flex-1 outline-none text-blue-100 placeholder-blue-400/60"
      />
    </div>
  );
}
