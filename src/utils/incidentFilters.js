const toSafeDate = (value) => {
  if (!value) return new Date(0);
  try {
    const date = value?.toDate ? value.toDate() : new Date(value);
    return Number.isNaN(date.getTime()) ? new Date(0) : date;
  } catch (e) {
    return new Date(0);
  }
};

export const filterIncidents = (incidents, filters) => {
  const keyword = (filters.keyword || '').trim().toLowerCase();
  const dateValue = filters.date;

  return incidents.filter((incident) => {
    const matchesStatus = filters.status === 'Todos' || incident.estado === filters.status;
    const matchesType = filters.type === 'Todos' || incident.tipo === filters.type;
    const incidentDate = toSafeDate(incident.fechaCreacion).toISOString().slice(0, 10);
    const matchesDate = !dateValue || incidentDate === dateValue;
    const searchable = [
      incident.tipo,
      incident.descripcion,
      incident.ubicacionTexto,
      incident.estado,
      incident.grupoIncidente,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    const matchesKeyword = !keyword || searchable.includes(keyword);

    return matchesStatus && matchesType && matchesDate && matchesKeyword;
  });
};

export const sortIncidentsByDateDesc = (incidents) =>
  [...incidents].sort((a, b) => {
    const dateA = toSafeDate(a.fechaCreacion).getTime();
    const dateB = toSafeDate(b.fechaCreacion).getTime();
    return dateB - dateA;
  });