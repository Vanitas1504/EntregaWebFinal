import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLayerGroup, FaListCheck } from 'react-icons/fa6';
import { useIncidents } from '@/hooks/useIncidents';
import { ConfirmationModal } from '@/modals/ConfirmationModal';
import { IncidentGroupModal } from '@/modals/IncidentGroupModal';
import { PrintButton } from '@/components/PrintButton';
import { StatusBadge } from '@/components/StatusBadge';
import { EmptyState } from '@/components/EmptyState';
import { buildDashboardMetrics } from '@/utils/dashboard';
import { INCIDENT_STATUSES } from '@/utils/constants';

export const AdminPanelPage = () => {
  const { incidents, updateState, groupIncidents } = useIncidents();
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [pending, setPending] = useState(null);
  const [pendingState, setPendingState] = useState('Reportado');

  const { total, byStatus } = useMemo(() => buildDashboardMetrics(incidents), [incidents]);

  const handleUpdateState = async () => {
    if (!pending) return;
    await updateState(pending.id, pendingState);
    setPending(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 print:hidden">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Administrador</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900">Panel de control global</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/incidentes" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700">
            Ver incidentes
          </Link>
          <button onClick={() => setGroupModalOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white">
            <FaLayerGroup /> Agrupar incidentes
          </button>
          <PrintButton onClick={() => window.print()} />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total incidentes</p>
          <p className="mt-2 text-3xl font-black text-slate-900">{total}</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Reportados</p>
          <p className="mt-2 text-3xl font-black text-rose-600">{byStatus['Reportado'] || 0}</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Resueltos</p>
          <p className="mt-2 text-3xl font-black text-emerald-600">{byStatus['Resuelto'] || 0}</p>
        </article>
      </div>

      {incidents.length ? (
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Gestión de estados</h2>
          <div className="space-y-4">
            {incidents.map((incident) => (
              <div key={incident.id} className="grid gap-4 rounded-2xl border border-slate-200 p-4 lg:grid-cols-[1.3fr_0.8fr_0.5fr] lg:items-center">
                <div className="flex items-center gap-4">
                  <img src={incident.imagenURL} alt={incident.tipo} className="h-20 w-20 rounded-2xl object-cover" />
                  <div>
                    <p className="text-lg font-bold text-slate-900">{incident.tipo}</p>
                    <p className="text-sm text-slate-500">{incident.ubicacionTexto}</p>
                    <div className="mt-2"><StatusBadge status={incident.estado} /></div>
                  </div>
                </div>
                <select
                  value={pending?.id === incident.id ? pendingState : incident.estado}
                  onChange={(event) => {
                    setPending({ id: incident.id, estado: incident.estado });
                    setPendingState(event.target.value);
                  }}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none"
                >
                  {INCIDENT_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <button
                  onClick={() => setPending({ id: incident.id, estado: incident.estado })}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <FaListCheck /> Confirmar
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <EmptyState title="No hay incidentes" description="Cuando se registren incidentes, aquí aparecerá el control administrativo global." />
      )}

      <ConfirmationModal
        open={Boolean(pending)}
        title="Confirmar cambio de estado"
        description={`Vas a cambiar el estado a ${pendingState}. Si el incidente está agrupado, todos los relacionados se actualizarán automáticamente.`}
        onCancel={() => setPending(null)}
        onConfirm={handleUpdateState}
        confirmLabel="Actualizar"
      />

      <IncidentGroupModal
        open={groupModalOpen}
        incidents={incidents}
        onClose={() => setGroupModalOpen(false)}
        onConfirm={async (ids, groupName) => groupIncidents(ids, groupName)}
      />
    </div>
  );
};