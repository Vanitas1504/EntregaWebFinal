import { useMemo, useState } from 'react';
import { INCIDENT_TYPES, LOCATION_OPTIONS } from '@/utils/constants';
import { validateIncidentForm } from '@/utils/validators';
import { Field } from '@/components/Field';
import { SelectField } from '@/components/SelectField';
import { TextareaField } from '@/components/TextareaField';
import { FileField } from '@/components/FileField';

const initialForm = {
  tipo: '',
  descripcion: '',
  ubicacionTexto: '',
  sourceLocation: 'manual',
};

export const IncidentForm = ({ onSubmit, submitting }) => {
  const [form, setForm] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [gps, setGps] = useState({ latitud: '', longitud: '' });

  const capturedPreview = useMemo(() => (imageFile ? URL.createObjectURL(imageFile) : ''), [imageFile]);

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleLocationMode = async (mode) => {
    updateField('sourceLocation', mode);
    if (mode === 'gps' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGps({
            latitud: Number(position.coords.latitude.toFixed(6)),
            longitud: Number(position.coords.longitude.toFixed(6)),
          });
        },
        () => setGps({ latitud: '', longitud: '' }),
        { enableHighAccuracy: true, timeout: 10000 }
      );
    }
  };

  const submitForm = async (event) => {
    event.preventDefault();
    const validation = validateIncidentForm({ ...form, imageFile });
    setErrors(validation);
    if (Object.keys(validation).length) return;

    await onSubmit({
      tipo: form.tipo,
      descripcion: form.descripcion,
      imageFile,
      ubicacionTexto: form.ubicacionTexto,
      latitud: gps.latitud,
      longitud: gps.longitud,
    });

    setForm(initialForm);
    setImageFile(null);
    setGps({ latitud: '', longitud: '' });
    setErrors({});
  };

  return (
    <form onSubmit={submitForm} className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Tipo de incidente" error={errors.tipo} required>
          <SelectField value={form.tipo} onChange={(event) => updateField('tipo', event.target.value)}>
            <option value="">Selecciona un tipo</option>
            {INCIDENT_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </SelectField>
        </Field>
        <Field label="Ubicación" error={errors.ubicacionTexto} required>
          <SelectField value={form.ubicacionTexto} onChange={(event) => updateField('ubicacionTexto', event.target.value)}>
            <option value="">Selecciona una ubicación</option>
            {LOCATION_OPTIONS.map((location) => (
              <option key={location} value={location}>{location}</option>
            ))}
          </SelectField>
        </Field>
      </div>

      <Field label="Descripción" error={errors.descripcion} required>
        <TextareaField
          rows={6}
          value={form.descripcion}
          onChange={(event) => updateField('descripcion', event.target.value)}
          placeholder="Describe el incidente con el mayor detalle posible"
        />
      </Field>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Fotografía" error={errors.imageFile} required>
          <FileField
            accept="image/*"
            capture="environment"
            onChange={(event) => setImageFile(event.target.files?.[0] || null)}
          />
        </Field>
        <Field label="Modo de ubicación" required>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => handleLocationMode('manual')} className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${form.sourceLocation === 'manual' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-300 bg-white text-slate-700'}`}>
              Manual
            </button>
            <button type="button" onClick={() => handleLocationMode('gps')} className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${form.sourceLocation === 'gps' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-300 bg-white text-slate-700'}`}>
              GPS
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-500">Si eliges GPS, se guardarán latitud y longitud automáticamente.</p>
        </Field>
      </div>

      {gps.latitud ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Coordenadas capturadas: {gps.latitud}, {gps.longitud}
        </div>
      ) : null}

      {capturedPreview ? (
        <img src={capturedPreview} alt="Vista previa" className="h-56 w-full rounded-3xl object-cover" />
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Guardando...' : 'Registrar incidente'}
      </button>
    </form>
  );
};