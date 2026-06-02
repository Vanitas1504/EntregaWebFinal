import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Field } from '@/components/Field';
import { useAuth } from '@/hooks/useAuth';
import { validateRegisterForm } from '@/utils/validators';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ nombre: '', correo: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateRegisterForm(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    try {
      setSubmitting(true);
      await register(form);
      navigate('/dashboard');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Nombre completo" error={errors.nombre} required>
        <input
          type="text"
          value={form.nombre}
          onChange={(event) => handleChange('nombre', event.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
          placeholder="Nombre completo"
        />
      </Field>
      <Field label="Correo institucional" error={errors.correo} required>
        <input
          type="email"
          value={form.correo}
          onChange={(event) => handleChange('correo', event.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
          placeholder="nombre@uniamazonia.edu.co"
        />
      </Field>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Contraseña" error={errors.password} required>
          <input
            type="password"
            value={form.password}
            onChange={(event) => handleChange('password', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            placeholder="Mínimo 8 caracteres"
          />
        </Field>
        <Field label="Confirmar contraseña" error={errors.confirmPassword} required>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(event) => handleChange('confirmPassword', event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            placeholder="Repite la contraseña"
          />
        </Field>
      </div>
      <p className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
        La cuenta se guarda en Firebase Authentication y el perfil básico se registra en la colección <strong>users</strong>.
      </p>
      <div className="flex items-center justify-between gap-3 text-sm">
        <Link to="/login" className="font-semibold text-emerald-300 hover:text-emerald-200">Ya tengo cuenta</Link>
        <Link to="/recuperar-password" className="font-semibold text-white hover:text-emerald-200">Recuperar contraseña</Link>
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {submitting ? 'Registrando...' : 'Crear cuenta'}
      </button>
    </form>
  );
};