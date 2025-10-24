import type { StatCardProps } from '../../interfaces/statCardProps';

export default function StatCard({ title, value, subtitle, icon }: StatCardProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex flex-col justify-between hover:border-cyan-500 transition">
      <div className="flex justify-between items-center">
        <h3 className="text-sm text-slate-400">{title}</h3>
        {icon && <div className="text-cyan-400">{icon}</div>}
      </div>
      <p className="text-2xl font-bold text-slate-100 mt-2">{value}</p>
      {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
    </div>
  );
}
