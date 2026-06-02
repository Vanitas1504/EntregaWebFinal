import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { incidentService } from '@/services/incidentService';
import { notificationService } from '@/services/notificationService';
import { AuthContext } from '@/context/AuthContext';

export const IncidentsContext = createContext(null);

export const IncidentsProvider = ({ children }) => {
  const { user, profile, isAdmin } = useContext(AuthContext) || {
    user: null,
    profile: null,
    isAdmin: false,
  };
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setIncidents([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    const unsubscribe = incidentService.subscribeToIncidents({
      role: isAdmin ? 'admin' : 'usuario',
      userId: user.uid,
      onData: (items) => {
        setIncidents(items);
        setLoading(false);
      },
      onError: (error) => {
        notificationService.error(error.message);
        setLoading(false);
      },
    });

    return unsubscribe;
  }, [user, isAdmin]);

  const value = useMemo(
    () => ({
      incidents,
      loading,
      totalIncidents: incidents.length,
      async createIncident(values) {
        const created = await incidentService.createIncident({ userId: user.uid, ...values });
        notificationService.success('Incidente registrado correctamente.');
        return created;
      },
      async updateState(incidentId, state) {
        const updatedCount = await incidentService.updateIncidentState(incidentId, state);
        notificationService.success(
          updatedCount > 1
            ? `Estado actualizado en ${updatedCount} incidentes agrupados.`
            : 'Estado actualizado correctamente.'
        );
      },
      async groupIncidents(incidentIds, groupName) {
        await incidentService.groupIncidents({ incidentIds, groupName });
        notificationService.success('Incidentes agrupados correctamente.');
      },
      async updateGroup(incidentId, groupName) {
        await incidentService.updateIncidentGroup(incidentId, groupName);
        notificationService.success('Grupo actualizado correctamente.');
      },
      profile,
    }),
    [incidents, loading, profile, user]
  );

  return <IncidentsContext.Provider value={value}>{children}</IncidentsContext.Provider>;
};