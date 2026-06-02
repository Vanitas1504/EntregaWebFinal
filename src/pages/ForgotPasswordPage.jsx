import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Field } from '@/components/Field';
import { useAuth } from '@/hooks/useAuth';

export const ForgotPasswordPage = () => {
  const { resetPassword } = useAuth();
  const [correo, setCorreo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setSubmitting(true);
      await resetPassword(correo);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Correo institucional" required>
        <input
          type="email"
          value={correo}
          onChange={(event) => setCorreo(event.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
          placeholder="nombre@uniamazonia.edu.co"
        />
      </Field>
      <p className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-sm text-blue-100">
        Si el correo está registrado, recibirás instrucciones para restablecer tu contraseña.
      </p>
      <div className="flex items-center justify-between gap-3 text-sm">
        <Link to="/login" className="font-semibold text-emerald-300 hover:text-emerald-200">Volver al login</Link>
        <Link to="/registro" className="font-semibold text-white hover:text-emerald-200">Crear cuenta</Link>
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {submitting ? 'Enviando...' : 'Enviar recuperación'}
      </button>
    </form>
  );
};