import { useMemo } from 'react';
import { FaListCheck, FaClock, FaTriangleExclamation, FaCircleCheck } from 'react-icons/fa6';
import { useIncidents } from '@/hooks/useIncidents';
import { StatCard } from '@/components/StatCard';
import { EmptyState } from '@/components/EmptyState';
import { IncidentCard } from '@/components/IncidentCard';
import { PrintButton } from '@/components/PrintButton';
import { StatusPieChart } from '@/charts/StatusPieChart';
import { TypeBarChart } from '@/charts/TypeBarChart';
import { MonthlyLineChart } from '@/charts/MonthlyLineChart';
import { buildStatusChart, buildTypeChart, buildMonthlyChart } from '@/utils/chartData';
import { buildDashboardMetrics } from '@/utils/dashboard';

export const DashboardPage = () => {
  const { incidents } = useIncidents();
  const { total, byStatus } = useMemo(() => buildDashboardMetrics(incidents), [incidents]);
  const recent = useMemo(() => incidents.slice(0, 6), [incidents]);
  const statusChart = useMemo(() => buildStatusChart(incidents), [incidents]);
  const typeChart = useMemo(() => buildTypeChart(incidents), [incidents]);
  const monthlyChart = useMemo(() => buildMonthlyChart(incidents), [incidents]);

  return (
    <div className="space-y-8 print:space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4 print:hidden">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Resumen</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900">Dashboard universitario</h1>
        </div>
        <PrintButton onClick={() => window.print()} />
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total incidentes" value={total} accent="emerald" icon={<FaListCheck className="text-xl" />} />
        <StatCard label="Reportados" value={byStatus['Reportado'] || 0} accent="rose" icon={<FaTriangleExclamation className="text-xl" />} />
        <StatCard label="En proceso" value={byStatus['En proceso'] || 0} accent="amber" icon={<FaClock className="text-xl" />} />
        <StatCard label="Resueltos" value={byStatus['Resuelto'] || 0} accent="blue" icon={<FaCircleCheck className="text-xl" />} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3 print:grid-cols-1">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Incidentes por estado</h2>
          <div className="mt-4 h-[20rem]"><StatusPieChart data={statusChart} /></div>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Incidentes por tipo</h2>
          <div className="mt-4 h-[20rem]"><TypeBarChart data={typeChart} /></div>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Incidentes por mes</h2>
          <div className="mt-4 h-[20rem]"><MonthlyLineChart data={monthlyChart} /></div>
        </section>
      </div>

      <section className="space-y-4 print:hidden">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900">Últimos reportes</h2>
        </div>
        {recent.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {recent.map((incident) => (
              <IncidentCard key={incident.id} incident={incident} />
            ))}
          </div>
        ) : (
          <EmptyState title="Aún no hay incidentes" description="Cuando se registren reportes, aparecerán aquí las estadísticas y los accesos recientes." />
        )}
      </section>
    </div>
  );
};