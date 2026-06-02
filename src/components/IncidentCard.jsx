import { Link } from 'react-router-dom';
import { FiMapPin, FiCalendar } from 'react-icons/fi';
import { StatusBadge } from '@/components/StatusBadge';
import { formatDateTime } from '@/utils/date';

export const IncidentCard = ({ incident }) => {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <img src={incident.imagenURL} alt={incident.tipo} className="h-52 w-full object-cover" />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{incident.tipo}</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900">{incident.ubicacionTexto}</h3>
          </div>
          <StatusBadge status={incident.estado} />
        </div>
        <p className="line-clamp-3 text-sm leading-6 text-slate-600">{incident.descripcion}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span className="inline-flex items-center gap-2"><FiCalendar /> {formatDateTime(incident.fechaCreacion)}</span>
          <span className="inline-flex items-center gap-2"><FiMapPin /> {incident.ubicacionTexto}</span>
        </div>
        <Link to={`/incidentes/${incident.id}`} className="inline-flex rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
          Ver detalle
        </Link>
      </div>
    </article>
  );
};