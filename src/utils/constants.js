export const INCIDENT_TYPES = [
  'Baño',
  'Electricidad',
  'Infraestructura',
  'Seguridad',
  'Equipos',
  'Otros',
];

export const INCIDENT_STATUSES = ['Reportado', 'En proceso', 'Resuelto'];

export const LOCATION_OPTIONS = [
  'Bloque A',
  'Bloque B',
  'Biblioteca',
  'Cafetería',
  'Laboratorios',
  'Auditorio',
  'Plaza Central',
  'Otro',
];

export const ROLE_OPTIONS = [
  { value: 'usuario', label: 'Usuario' },
  { value: 'admin', label: 'Administrador' },
];

export const DEFAULT_INCIDENT_FILTERS = {
  status: 'Todos',
  type: 'Todos',
  date: '',
  keyword: '',
};

export const STORAGE_PATHS = {
  incidentImages: 'incident-images',
};