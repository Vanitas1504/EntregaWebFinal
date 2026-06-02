const statusStyles = {
  Reportado: 'bg-red-100 text-red-700 border-red-200',
  'En proceso': 'bg-amber-100 text-amber-700 border-amber-200',
  Resuelto: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

export const StatusBadge = ({ status }) => {
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[status] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>{status}</span>;
};