import { useMemo, useState } from 'react';
import { ConfirmationModal } from '@/modals/ConfirmationModal';
import { generateGroupId } from '@/utils/grouping';

export const IncidentGroupModal = ({ open, incidents, onClose, onConfirm }) => {
  const [selected, setSelected] = useState([]);
  const [groupName, setGroupName] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  const selectedIncidents = useMemo(() => incidents.filter((incident) => selected.includes(incident.id)), [incidents, selected]);

  if (!open) return null;

  const handleSubmit = async () => {
    const groupId = groupName.trim() || generateGroupId();
    await onConfirm(selected, groupId, selectedIncidents);
    setSelected([]);
    setGroupName('');
    setConfirmOpen(false);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/60 px-4">
        <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-soft">
          <h3 className="text-xl font-bold text-slate-900">Agrupar incidentes</h3>
          <p className="mt-2 text-sm text-slate-600">Selecciona incidentes relacionados y asígnales un identificador común.</p>
          <input
            value={groupName}
            onChange={(event) => setGroupName(event.target.value)}
            placeholder="Ej: Fuga de agua biblioteca"
            className="mt-4 w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-emerald-500"
          />
          <div className="mt-4 max-h-72 space-y-3 overflow-y-auto">
            {incidents.map((incident) => (
              <label key={incident.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-3">
                <input
                  type="checkbox"
                  checked={selected.includes(incident.id)}
                  onChange={(event) =>
                    setSelected((current) =>
                      event.target.checked ? [...current, incident.id] : current.filter((id) => id !== incident.id)
                    )
                  }
                  className="mt-1"
                />
                <span>
                  <strong className="block text-sm text-slate-900">{incident.tipo}</strong>
                  <span className="text-xs text-slate-500">{incident.ubicacionTexto}</span>
                </span>
              </label>
            ))}
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={onClose} className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
              Cancelar
            </button>
            <button
              onClick={() => setConfirmOpen(true)}
              disabled={!selected.length}
              className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Agrupar seleccionados
            </button>
          </div>
        </div>
      </div>
      <ConfirmationModal
        open={confirmOpen}
        title="Confirmar agrupación"
        description={`Vas a agrupar ${selected.length} incidentes. Esta acción los relacionará para actualizar su estado en conjunto.`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleSubmit}
        confirmLabel="Agrupar"
      />
    </>
  );
};