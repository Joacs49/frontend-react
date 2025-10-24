import StatCard from "../components/dashboard/StatCard";
import RecentSurveyCard from "../components/dashboard/RecentSurveyCard";
import { useFetchDashboardData } from "../hooks/useFetchDashboardData";
import { FileText, ListChecks, CheckCircle2, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { plantillas, encuestas, promedioCMM, loading } = useFetchDashboardData();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-slate-400">
        Cargando información del dashboard...
      </div>
    );
  }

  const completadas = encuestas.filter((e) => e.estado === "completa").length;
  const enProgreso = encuestas.filter((e) => e.estado === "en_progreso").length;

  return (
    <section className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-100">
          Bienvenido al Sistema DAMA
        </h1>
        <p className="text-slate-400">
          Gestiona tus encuestas y evalúa el nivel de madurez de tu organización
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Plantillas Activas"
          value={plantillas.length}
          icon={<FileText size={18} />}
        />
        <StatCard
          title="Encuestas en Progreso"
          value={enProgreso}
          icon={<ListChecks size={18} />}
        />
        <StatCard
          title="Completadas"
          value={completadas}
          icon={<CheckCircle2 size={18} />}
        />
        <StatCard
          title="Nivel Promedio CMM"
          value={promedioCMM?.toFixed(1) ?? "—"}
          subtitle="+0.3 vs anterior"
          icon={<TrendingUp size={18} />}
        />
      </div>

      <section>
        <h2 className="text-lg font-semibold text-slate-100 mb-3">
          Encuestas Recientes
        </h2>

        {encuestas.length === 0 ? (
          <div className="text-slate-500 italic">
            No hay encuestas registradas aún.
          </div>
        ) : (
          <div className="space-y-3">
            {encuestas.slice(0, 3).map((encuesta) => (
              <RecentSurveyCard key={encuesta.id} encuesta={encuesta} />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
