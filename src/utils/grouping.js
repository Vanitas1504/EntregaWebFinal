export const generateGroupId = () => `grupo-${crypto.randomUUID()}`;

export const buildIncidentGroupLabel = (incidents) => {
  if (!incidents.length) return '';
  const first = incidents[0];
  return `${first.tipo} - ${first.ubicacionTexto}`.slice(0, 80);
};