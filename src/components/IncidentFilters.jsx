import { INCIDENT_STATUSES, INCIDENT_TYPES } from '@/utils/constants';
import { SelectField } from '@/components/SelectField';
import { SearchField } from '@/components/SearchField';

export const IncidentFilters = ({ filters, onChange }) => {
  return (
    <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-4">
      <SearchField value={filters.keyword} onChange={(event) => onChange('keyword', event.target.value)} placeholder="Palabra clave o ubicación" />
      <SelectField value={filters.status} onChange={(event) => onChange('status', event.target.value)}>
        <option value="Todos">Todos los estados</option>
        {INCIDENT_STATUSES.map((status) => (
          <option key={status} value={status}>{status}</option>
        ))}
      </SelectField>
      <SelectField value={filters.type} onChange={(event) => onChange('type', event.target.value)}>
        <option value="Todos">Todos los tipos</option>
        {INCIDENT_TYPES.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </SelectField>
      <input
        type="date"
        value={filters.date}
        onChange={(event) => onChange('date', event.target.value)}
        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
      />
    </div>
  );
};