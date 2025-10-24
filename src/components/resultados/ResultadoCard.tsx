import type { ResultadoCardProps } from "../../interfaces/resultadoCardProps";

export default function ResultadoCard({ title, value, subtitle }: ResultadoCardProps) {
  return (
    <div className="bg-blue-950/50 border border-blue-800/50 rounded-xl p-4 text-center shadow-md shadow-blue-900/20">
      <h3 className="text-sky-400 text-sm mb-1">{title}</h3>
      <p className="text-blue-100 text-2xl font-semibold">{value ?? "--"}</p>
      {subtitle && <p className="text-blue-400 text-xs mt-1">{subtitle}</p>}
    </div>
  );
}
