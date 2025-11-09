import { Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "@/pages/Auth/Login";
import { RegisterPage } from "@/pages/Auth/Register";
import DashboardPage from "@/pages/Dashboard";
import { ResidentialHomePage } from "@/pages/Residential/Home";
import { CreateSolicitationPage } from "@/pages/Residential/CreateSolicitation";
import { MySolicitationsPage } from "@/pages/Residential/MySolicitations";
import { ProfilePage } from "@/pages/Residential/Profile";
import { CollectorSolicitationsPage } from "@/pages/Collector/Solicitations";
import { PrivateRoute } from "./PrivateRoute";
import { useAuth } from "@/contexts/AuthContext";

export const AppRoutes = () => {
  const { user } = useAuth();
  const perfil = user?.perfil?.toLowerCase() || null;

  return (
      <Routes>
        {/* Rota inicial → redireciona com base no login */}
        <Route
          path="/"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<RegisterPage />} />

        {/* Dashboard comum */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />

        {/* Rota de Solicitações - componente único que se adapta ao perfil */}
        <Route
          path="/solicitacoes"
          element={
            <PrivateRoute>
              <CollectorSolicitationsPage />
            </PrivateRoute>
          }
        />

        {/* Rotas específicas para perfil Residencial */}
        <Route
          path="/residential/home"
          element={
            <PrivateRoute allowedProfile="residencial">
              <ResidentialHomePage />
            </PrivateRoute>
          }
        />

        <Route
          path="/residential/create-solicitation"
          element={
            <PrivateRoute allowedProfile="residencial">
              <CreateSolicitationPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/perfil"
          element={
            <PrivateRoute allowedProfile="residencial">
              <ProfilePage />
            </PrivateRoute>
          }
        />

        {/* Qualquer rota inválida → redireciona conforme perfil */}
        <Route
          path="*"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
  );
};

export default AppRoutes;
