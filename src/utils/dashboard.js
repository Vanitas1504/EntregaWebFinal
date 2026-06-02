import { INCIDENT_STATUSES } from '@/utils/constants';

export const buildDashboardMetrics = (incidents) => {
  const total = incidents.length;
  const byStatus = INCIDENT_STATUSES.reduce((acc, status) => {
    acc[status] = incidents.filter((incident) => incident.estado === status).length;
    return acc;
  }, {});

  return { total, byStatus };
};