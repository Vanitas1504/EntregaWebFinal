import { NavLink } from 'react-router-dom';
import { FaGaugeHigh, FaRegFolderOpen, FaRegSquarePlus, FaUsersGear } from 'react-icons/fa6';
import { useAuth } from '@/hooks/useAuth';
import { Brand } from '@/components/Brand';

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
    isActive ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'text-slate-300 hover:bg-white/10 hover:text-white'
  }`;

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: FaGaugeHigh },
  { to: '/incidentes', label: 'Incidentes', icon: FaRegFolderOpen },
  { to: '/incidentes/nuevo', label: 'Reportar incidente', icon: FaRegSquarePlus },
];

const renderNavLink = ({ to, label, icon: Icon }, onNavigate) => (
  <NavLink key={to} to={to} className={linkClass} onClick={onNavigate}>
    <Icon />
    {label}
  </NavLink>
);

const SidebarContent = ({ isAdmin, onNavigate }) => (
  <>
    <Brand />
    <nav className="mt-10 flex flex-1 flex-col gap-3">
      {navItems.map((item) => renderNavLink(item, onNavigate))}
      {isAdmin ? (
        <>
          <NavLink to="/admin" className={linkClass} onClick={onNavigate}>
            <FaUsersGear />
            Panel administrador
          </NavLink>
          <NavLink to="/admin/usuarios" className={linkClass} onClick={onNavigate}>
            <FaUsersGear />
            Gestionar usuarios
          </NavLink>
        </>
      ) : null}
    </nav>
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      <p className="font-semibold text-white">Cobertura funcional</p>
      <p className="mt-2 leading-6">Registro, consulta, control de estado, agrupación y estadísticas con Firebase.</p>
    </div>
  </>
);

export const Sidebar = ({ open = false, onNavigate }) => {
  const { isAdmin } = useAuth();

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-72 flex-col border-r border-white/10 bg-slate-950 px-5 py-6 text-white lg:flex">
        <SidebarContent isAdmin={isAdmin} onNavigate={onNavigate} />
      </aside>

      <div
        className={`fixed inset-0 z-30 bg-slate-950/60 transition-opacity duration-300 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onNavigate}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-72 flex-col border-r border-white/10 bg-slate-950 px-5 py-6 text-white shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent isAdmin={isAdmin} onNavigate={onNavigate} />
      </aside>
    </>
  );
};