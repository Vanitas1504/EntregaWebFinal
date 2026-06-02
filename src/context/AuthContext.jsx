import { createContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/firebase/config';
import { authService } from '@/services/authService';
import { notificationService } from '@/services/notificationService';

export const AuthContext = createContext(null);

const isCopilotAdminEmail = (correo) => String(correo || '').toLowerCase().includes('copilot');

const resolveUserProfile = async (firebaseUser, userProfile) => {
  const shouldBeAdmin = isCopilotAdminEmail(firebaseUser.email);
  const resolvedProfile = userProfile
    ? {
        ...userProfile,
        id: userProfile.id || firebaseUser.uid,
        nombre: userProfile.nombre || firebaseUser.displayName || 'Usuario',
        correo: firebaseUser.email || userProfile.correo,
        rol: shouldBeAdmin ? 'admin' : userProfile.rol || 'usuario',
      }
    : {
        id: firebaseUser.uid,
        nombre: firebaseUser.displayName || 'Usuario',
        correo: firebaseUser.email,
        rol: shouldBeAdmin ? 'admin' : 'usuario',
      };

  if (shouldBeAdmin && userProfile?.rol !== 'admin') {
    await authService.upsertUserProfile(firebaseUser.uid, resolvedProfile);
  }

  return resolvedProfile;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (!firebaseUser) {
          setUser(null);
          setProfile(null);
          setLoading(false);
          return;
        }

        setUser(firebaseUser);
        const userProfile = await authService.getUserProfile(firebaseUser.uid);
        setProfile(await resolveUserProfile(firebaseUser, userProfile));
      } catch (error) {
        notificationService.error(error.message);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const value = useMemo(
    () => ({
      user,
      profile,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: profile?.rol === 'admin',
      async login(values) {
        setLoading(true);
        try {
          const firebaseUser = await authService.login(values);
          const userProfile = await authService.getUserProfile(firebaseUser.uid);
          setUser(firebaseUser);
          setProfile(await resolveUserProfile(firebaseUser, userProfile));
          notificationService.success('Inicio de sesión exitoso.');
        } catch (error) {
          notificationService.error(error.message);
          throw error;
        } finally {
          setLoading(false);
        }
      },
      async register(values) {
        setLoading(true);
        try {
          const firebaseUser = await authService.register(values);
          setUser(firebaseUser);
          setProfile(await resolveUserProfile(firebaseUser, {
            id: firebaseUser.uid,
            nombre: values.nombre,
            correo: values.correo,
            rol: 'usuario',
          }));
          notificationService.success('Cuenta creada correctamente.');
        } catch (error) {
          notificationService.error(error.message);
          throw error;
        } finally {
          setLoading(false);
        }
      },
      async resetPassword(correo) {
        await authService.sendResetPassword(correo);
        notificationService.success('Correo de recuperación enviado.');
      },
      async logout() {
        await authService.logout();
        setUser(null);
        setProfile(null);
        notificationService.success('Sesión cerrada.');
      },
    }),
    [loading, profile, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};