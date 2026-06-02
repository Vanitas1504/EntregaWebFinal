import { useEffect, useState } from 'react';
import { Field } from '@/components/Field';
import { EmptyState } from '@/components/EmptyState';
import { ROLE_OPTIONS } from '@/utils/constants';
import { userService } from '@/services/userService';
import { notificationService } from '@/services/notificationService';

export const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState({});

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await userService.getUsers();
        setUsers(data);
      } catch (error) {
        notificationService.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const updateRole = async (userId, role) => {
    try {
      setSaving((current) => ({ ...current, [userId]: true }));
      await userService.updateRole(userId, role);
      setUsers((current) => current.map((user) => (user.id === userId ? { ...user, rol: role } : user)));
      notificationService.success('Rol actualizado.');
    } catch (error) {
      notificationService.error(error.message);
    } finally {
      setSaving((current) => ({ ...current, [userId]: false }));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Usuarios</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900">Gestión de usuarios</h1>
      </div>

      {loading ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-500">Cargando usuarios...</div>
      ) : users.length ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {users.map((user) => (
            <article key={user.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-900">{user.nombre}</h2>
                <p className="text-sm text-slate-500">{user.correo}</p>
              </div>
              <div className="mt-5">
                <Field label="Rol actual">
                  <select
                    value={user.rol || 'usuario'}
                    onChange={(event) => updateRole(user.id, event.target.value)}
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none"
                  >
                    {ROLE_OPTIONS.map((role) => (
                      <option key={role.value} value={role.value}>{role.label}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="mt-4 text-xs uppercase tracking-[0.25em] text-slate-400">
                {saving[user.id] ? 'Guardando...' : 'Perfil sincronizado con Firestore'}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No hay usuarios" description="Cuando los usuarios se registren, aparecerán aquí para administración de roles." />
      )}
    </div>
  );
};