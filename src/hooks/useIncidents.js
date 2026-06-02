import { useContext } from 'react';
import { IncidentsContext } from '@/context/IncidentsContext';

const fallbackIncidentsContext = {
	incidents: [] ,
	loading: false,
	totalIncidents: 0,
	createIncident: async () => null,
	updateState: async () => null,
	groupIncidents: async () => null,
	updateGroup: async () => null,
	profile: null,
};

export const useIncidents = () => useContext(IncidentsContext) ?? fallbackIncidentsContext;