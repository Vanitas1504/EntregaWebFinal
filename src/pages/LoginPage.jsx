import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Field } from '@/components/Field';
import { useAuth } from '@/hooks/useAuth';
import { validateLoginForm } from '@/utils/validators';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ correo: '', password: '', rememberSession: true });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateLoginForm(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    try {
      setSubmitting(true);
      await login(form);
      navigate('/dashboard');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Correo institucional" error={errors.correo} required>
        <input
          type="email"
          value={form.correo}
          onChange={(event) => handleChange('correo', event.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
          placeholder="nombre@uniamazonia.edu.co"
        />
      </Field>
      <Field label="Contraseña" error={errors.password} required>
        <input
          type="password"
          value={form.password}
          onChange={(event) => handleChange('password', event.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
          placeholder="********"
        />
      </Field>
      <label className="flex items-center gap-3 text-sm text-slate-300">
        <input
          type="checkbox"
          checked={form.rememberSession}
          onChange={(event) => handleChange('rememberSession', event.target.checked)}
          className="h-4 w-4 rounded border-slate-500 bg-slate-900 text-emerald-500"
        />
        Recordar sesión
      </label>
      <div className="flex items-center justify-between gap-3 text-sm">
        <Link to="/recuperar-password" className="font-semibold text-emerald-300 hover:text-emerald-200">Recuperar contraseña</Link>
        <Link to="/registro" className="font-semibold text-white hover:text-emerald-200">Crear cuenta</Link>
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {submitting ? 'Ingresando...' : 'Iniciar sesión'}
      </button>
    </form>
  );
};