import { FaTriangleExclamation } from 'react-icons/fa6';

export const Brand = () => {
  return (
    <div className="flex items-center gap-3 text-white">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/30">
        <FaTriangleExclamation className="text-xl" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">Universidad de la Amazonia</p>
        <h1 className="text-lg font-black leading-tight">Incidentes UA</h1>
      </div>
    </div>
  );
};