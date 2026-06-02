export const LoadingScreen = ({ message = 'Cargando...' }) => {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-950 text-white">
      <div className="rounded-3xl border border-white/10 bg-white/5 px-8 py-6 text-center shadow-soft backdrop-blur">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-emerald-400 border-t-transparent" />
        <p className="text-sm text-slate-200">{message}</p>
      </div>
    </div>
  );
};