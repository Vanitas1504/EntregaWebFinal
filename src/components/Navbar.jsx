import { FiLogOut, FiMenu } from 'react-icons/fi';
import { useAuth } from '@/hooks/useAuth';
import { StatusBadge } from '@/components/StatusBadge';

export const Navbar = ({ onMenuClick }) => {
  const { profile, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 lg:hidden"
        >
          <FiMenu />
          Menú
        </button>
        <div className="hidden lg:block">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Sistema de Gestión</p>
          <h2 className="text-lg font-bold text-slate-900">Panel de control universitario</h2>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-right">
            <p className="text-xs text-slate-500">Sesión activa</p>
            <p className="text-sm font-semibold text-slate-900">{profile?.nombre || 'Usuario'}</p>
          </div>
          <StatusBadge status={profile?.rol === 'admin' ? 'Resuelto' : 'Reportado'} />
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};