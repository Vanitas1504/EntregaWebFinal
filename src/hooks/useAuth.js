import { useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';

const fallbackAuthContext = {
	user: null,
	profile: null,
	loading: false,
	isAuthenticated: false,
	isAdmin: false,
	login: async () => null,
	register: async () => null,
	resetPassword: async () => null,
	logout: async () => null,
};

export const useAuth = () => useContext(AuthContext) ?? fallbackAuthContext;