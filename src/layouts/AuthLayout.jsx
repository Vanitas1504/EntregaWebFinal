import { Link } from 'react-router-dom';
import { Brand } from '@/components/Brand';

export const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.22),_transparent_30%),linear-gradient(135deg,_#0f172a_0%,_#111827_48%,_#082f49_100%)] px-4 py-6 text-slate-100">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-soft backdrop-blur-xl lg:flex-row">
        <section className="flex flex-1 flex-col justify-between gap-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 lg:p-12">
          <div className="space-y-6">
            <Brand />
            <div className="max-w-xl space-y-4">
              <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-200">
                Universidad de la Amazonia
              </span>
              <h1 className="text-4xl font-black leading-tight text-white md:text-5xl">Sistema de Gestión de Incidentes Universitarios</h1>
              <p className="text-sm leading-7 text-slate-200 md:text-base">{subtitle}</p>
            </div>
          </div>
          <div className="grid gap-4 text-sm text-slate-200 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-slate-950/20 p-4">
              Registro de incidentes con evidencia fotográfica y geolocalización.
            </article>
            <article className="rounded-2xl border border-white/10 bg-slate-950/20 p-4">
              Panel administrativo con estados, agrupación y métricas globales.
            </article>
            <article className="rounded-2xl border border-white/10 bg-slate-950/20 p-4">
              Diseño responsive pensado para móvil, tablet y escritorio.
            </article>
          </div>
        </section>
        <section className="flex flex-1 items-center justify-center bg-slate-950/40 p-6 lg:p-10">
          <div className="w-full max-w-lg rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft lg:p-8">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">Acceso Seguro</p>
                <h2 className="text-2xl font-bold text-white">{title}</h2>
              </div>
              <Link to="/" className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-400/40 hover:text-white">
                Inicio
              </Link>
            </div>
            {children}
          </div>
        </section>
      </div>
    </div>
  );
};