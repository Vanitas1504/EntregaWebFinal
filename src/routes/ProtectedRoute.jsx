import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { LoadingScreen } from '@/components/LoadingScreen';

export const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <LoadingScreen message="Verificando acceso..." />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
};