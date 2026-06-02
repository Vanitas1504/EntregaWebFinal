import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { AdminRoute } from '@/routes/AdminRoute';
import { AppLayout } from '@/layouts/AppLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { IncidentsPage } from '@/pages/IncidentsPage';
import { CreateIncidentPage } from '@/pages/CreateIncidentPage';
import { IncidentDetailPage } from '@/pages/IncidentDetailPage';
import { AdminPanelPage } from '@/pages/AdminPanelPage';
import { UsersPage } from '@/pages/UsersPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const AppRouter = () => {
  return (
    <BrowserRouter basename="/EntregaWebFinal">
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/incidentes" element={<IncidentsPage />} />
            <Route path="/admin/incidentes" element={<IncidentsPage />} />
            <Route path="/incidentes/nuevo" element={<CreateIncidentPage />} />
            <Route path="/incidentes/:id" element={<IncidentDetailPage />} />
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminPanelPage />} />
              <Route path="/admin/usuarios" element={<UsersPage />} />
            </Route>
          </Route>
        </Route>

        <Route
          path="/login"
          element={
            <AuthLayout title="Iniciar sesión" subtitle="Accede con tu correo institucional para registrar y consultar incidentes en la universidad.">
              <LoginPage />
            </AuthLayout>
          }
        />
        <Route
          path="/registro"
          element={
            <AuthLayout title="Crear cuenta" subtitle="Registra tu acceso institucional para reportar incidentes y hacer seguimiento de tus solicitudes.">
              <RegisterPage />
            </AuthLayout>
          }
        />
        <Route
          path="/recuperar-password"
          element={
            <AuthLayout title="Recuperar contraseña" subtitle="Te enviaremos un enlace al correo institucional para restablecer el acceso.">
              <ForgotPasswordPage />
            </AuthLayout>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
 </BrowserRouter>
  );
};