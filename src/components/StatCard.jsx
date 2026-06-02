export const StatCard = ({ label, value, icon, accent = 'emerald' }) => {
  const accentClasses = {
    emerald: 'from-emerald-500/20 to-emerald-400/5 text-emerald-300',
    blue: 'from-blue-500/20 to-blue-400/5 text-blue-300',
    amber: 'from-amber-500/20 to-amber-400/5 text-amber-300',
    rose: 'from-rose-500/20 to-rose-400/5 text-rose-300',
  };

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className={`mb-4 inline-flex rounded-2xl bg-gradient-to-br ${accentClasses[accent]} p-3`}>
        {icon}
      </div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-black text-slate-900">{value}</p>
    </article>
  );
};