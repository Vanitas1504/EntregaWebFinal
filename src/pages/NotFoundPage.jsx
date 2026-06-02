import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-950 px-4 text-white">
      <div className="max-w-xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-soft">
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">404</p>
        <h1 className="mt-4 text-4xl font-black">Página no encontrada</h1>
        <p className="mt-3 text-slate-300">La ruta solicitada no existe o ya no está disponible.</p>
        <Link to="/dashboard" className="mt-6 inline-flex rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950">
          Volver al dashboard
        </Link>
      </div>
    </div>
  );
};