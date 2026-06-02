import { INCIDENT_STATUSES } from '@/utils/constants';
import { formatMonthKey } from '@/utils/date';

export const buildStatusChart = (incidents) => {
  const counts = INCIDENT_STATUSES.map((status) => ({
    status,
    total: incidents.filter((incident) => incident.estado === status).length,
  }));

  return {
    labels: counts.map((item) => item.status),
    datasets: [
      {
        label: 'Incidentes',
        data: counts.map((item) => item.total),
        backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
        borderWidth: 0,
      },
    ],
  };
};

export const buildTypeChart = (incidents) => {
  const typeMap = incidents.reduce((acc, incident) => {
    acc[incident.tipo] = (acc[incident.tipo] || 0) + 1;
    return acc;
  }, {});

  return {
    labels: Object.keys(typeMap),
    datasets: [
      {
        label: 'Incidentes por tipo',
        data: Object.values(typeMap),
        backgroundColor: ['#0f172a', '#1d4ed8', '#0f766e', '#f97316', '#8b5cf6', '#dc2626'],
        borderRadius: 14,
      },
    ],
  };
};

export const buildMonthlyChart = (incidents) => {
  const monthMap = incidents.reduce((acc, incident) => {
    const month = formatMonthKey(incident.fechaCreacion);
    if (!month) return acc;
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  const labels = Object.keys(monthMap);

  return {
    labels,
    datasets: [
      {
        label: 'Incidentes por mes',
        data: labels.map((label) => monthMap[label]),
        borderColor: '#0f766e',
        backgroundColor: 'rgba(15, 118, 110, 0.16)',
        tension: 0.35,
        fill: true,
      },
    ],
  };
};