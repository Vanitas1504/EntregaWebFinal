import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/StatusBadge';
import { formatDateTime } from '@/utils/date';

export const IncidentTable = ({ incidents }) => {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-[0.2em] text-slate-500">
          <tr>
            <th className="px-5 py-4">Incidente</th>
            <th className="px-5 py-4">Estado</th>
            <th className="px-5 py-4">Fecha</th>
            <th className="px-5 py-4">Ubicación</th>
            <th className="px-5 py-4">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {incidents.map((incident) => (
            <tr key={incident.id} className="text-sm text-slate-700">
              <td className="px-5 py-4">
                <div className="flex items-center gap-4">
                  <img src={incident.imagenURL} alt={incident.tipo} className="h-16 w-16 rounded-2xl object-cover" />
                  <div>
                    <p className="font-semibold text-slate-900">{incident.tipo}</p>
                    <p className="text-xs text-slate-500 line-clamp-2">{incident.descripcion}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-4"><StatusBadge status={incident.estado} /></td>
              <td className="px-5 py-4">{formatDateTime(incident.fechaCreacion)}</td>
              <td className="px-5 py-4">{incident.ubicacionTexto}</td>
              <td className="px-5 py-4">
                <Link to={`/incidentes/${incident.id}`} className="rounded-2xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700">
                  Ver detalle
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};