import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { IncidentsProvider } from '@/context/IncidentsContext';
import { AppRouter } from '@/routes/AppRouter';

export const App = () => {
  return (
    <AuthProvider>
      <IncidentsProvider>
        <Toaster position="top-right" toastOptions={{ style: { borderRadius: '16px' } }} />
        <AppRouter />
      </IncidentsProvider>
    </AuthProvider>
  );
};