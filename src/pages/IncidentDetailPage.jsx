import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiMapPin } from 'react-icons/fi';
import { useAuth } from '@/hooks/useAuth';
import { useIncidents } from '@/hooks/useIncidents';
import { incidentService } from '@/services/incidentService';
import { StatusBadge } from '@/components/StatusBadge';
import { LoadingScreen } from '@/components/LoadingScreen';
import { ImageModal } from '@/modals/ImageModal';
import { ConfirmationModal } from '@/modals/ConfirmationModal';
import { formatDateTime } from '@/utils/date';
import { INCIDENT_STATUSES } from '@/utils/constants';

export const IncidentDetailPage = () => {
  const { id } = useParams();
  const { isAdmin } = useAuth();
  const { updateState } = useIncidents();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showImage, setShowImage] = useState(false);
  const [pendingState, setPendingState] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = incidentService.subscribeToIncidentDetail(
      id,
      (data) => {
        setIncident(data);
        setLoading(false);
      },
      () => setLoading(false)
    );

    return unsubscribe;
  }, [id]);

  const handleStateUpdate = async () => {
    await updateState(id, pendingState);
    setConfirmOpen(false);
  };

  if (loading) return <LoadingScreen message="Cargando detalle del incidente..." />;
  if (!incident) return <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-500">El incidente no existe o no tienes acceso.</div>;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Detalle</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900">{incident.tipo}</h1>
          <p className="mt-1 text-sm text-slate-500">{formatDateTime(incident.fechaCreacion)}</p>
        </div>
        <StatusBadge status={incident.estado} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <button onClick={() => setShowImage(true)} className="block w-full">
            <img src={incident.imagenURL} alt={incident.tipo} className="h-[26rem] w-full object-cover" />
          </button>
          <div className="space-y-4 p-6">
            <p className="leading-7 text-slate-700">{incident.descripcion}</p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Ubicación</p>
                <p className="mt-2 font-semibold text-slate-900">{incident.ubicacionTexto}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Coordenadas GPS</p>
                <p className="mt-2 font-semibold text-slate-900">
                  {incident.latitud || 'Sin latitud'} / {incident.longitud || 'Sin longitud'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Usuario reportante</p>
            <p className="mt-2 text-lg font-bold text-slate-900">{incident.usuarioId}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Grupo incidente</p>
            <p className="mt-2 text-sm text-slate-700">{incident.grupoIncidente || 'Sin agrupar'}</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FiMapPin />
            {incident.ubicacionTexto}
          </div>

          {isAdmin ? (
            <div className="space-y-3 rounded-3xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-sm font-bold text-emerald-800">Gestión administrativa</p>
              <select
                value={pendingState || incident.estado}
                onChange={(event) => setPendingState(event.target.value)}
                className="w-full rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm outline-none"
              >
                {INCIDENT_STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <button
                onClick={() => setConfirmOpen(true)}
                className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white"
              >
                Cambiar estado
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <ImageModal open={showImage} imageURL={incident.imagenURL} title={incident.tipo} onClose={() => setShowImage(false)} />
      <ConfirmationModal
        open={confirmOpen}
        title="Confirmar cambio de estado"
        description={`Vas a cambiar el estado del incidente a ${pendingState || incident.estado}. Si pertenece a un grupo, todos los incidentes relacionados se actualizarán.`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleStateUpdate}
        confirmLabel="Actualizar"
      />
    </div>
  );
};