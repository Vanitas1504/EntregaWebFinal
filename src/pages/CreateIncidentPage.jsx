import { useState } from 'react';
import { IncidentForm } from '@/components/IncidentForm';
import { useIncidents } from '@/hooks/useIncidents';
import { notificationService } from '@/services/notificationService';

export const CreateIncidentPage = () => {
  const { createIncident } = useIncidents();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setSubmitting(true);
      await createIncident(values);
    } catch (error) {
      notificationService.error(error.message || 'No se pudo guardar el incidente.');
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Nuevo reporte</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900">Registrar incidente</h1>
        <p className="mt-2 text-sm text-slate-600">Completa el formulario con imagen obligatoria, ubicación y descripción detallada.</p>
      </div>
      <IncidentForm onSubmit={handleSubmit} submitting={submitting} />
    </div>
  );
};