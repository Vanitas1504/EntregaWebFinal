import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useIncidents } from '@/hooks/useIncidents';
import { IncidentFilters } from '@/components/IncidentFilters';
import { IncidentCard } from '@/components/IncidentCard';
import { IncidentTable } from '@/components/IncidentTable';
import { EmptyState } from '@/components/EmptyState';
import { DEFAULT_INCIDENT_FILTERS } from '@/utils/constants';
import { filterIncidents, sortIncidentsByDateDesc } from '@/utils/incidentFilters';

export const IncidentsPage = () => {
  const { incidents, loading } = useIncidents();
  const [filters, setFilters] = useState(DEFAULT_INCIDENT_FILTERS);

  const filteredIncidents = useMemo(
    () => filterIncidents(sortIncidentsByDateDesc(incidents), filters),
    [filters, incidents]
  );

  const handleFilterChange = (field, value) => setFilters((current) => ({ ...current, [field]: value }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Consulta</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900">Listado de incidentes</h1>
        </div>
        <Link to="/incidentes/nuevo" className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500">
          Crear incidente
        </Link>
      </div>

      <IncidentFilters filters={filters} onChange={handleFilterChange} />

      {loading ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-500">Cargando incidentes...</div>
      ) : filteredIncidents.length ? (
        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 print:hidden lg:hidden">
            {filteredIncidents.map((incident) => (
              <IncidentCard key={incident.id} incident={incident} />
            ))}
          </div>
          <div className="hidden lg:block">
            <IncidentTable incidents={filteredIncidents} />
          </div>
        </div>
      ) : (
        <EmptyState
          title="No hay incidentes para mostrar"
          description="Prueba modificando los filtros o crea un nuevo reporte para comenzar el seguimiento."
          action={<Link to="/incidentes/nuevo" className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Nuevo incidente</Link>}
        />
      )}
    </div>
  );
};