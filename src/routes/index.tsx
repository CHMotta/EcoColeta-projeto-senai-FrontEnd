import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "@/pages/Auth/Login";
import { RegisterPage } from "@/pages/Auth/Register";
import DashboardPage from "@/pages/Dashboard";
import { Home as ResidentialHome } from "@/pages/Residential/Home";
import { CreateSolicitation } from "@/pages/Residential/CreateSolicitation";
import { MySolicitations } from "@/pages/Residential/MySolicitations";
import { Solicitations as CollectorSolicitations } from "@/pages/Collector/Solicitations";
import { PrivateRoute } from "./PrivateRoute";

export const AppRoutes = () => {
  const getUser = () => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  };

  const user = getUser();
  const perfil = user?.perfil || null;

  return (
    <Router>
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
        <Route path="/register" element={<RegisterPage />} />

        {/* Dashboard comum */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />

        {/* Rotas para perfil Residencial */}
        <Route
          path="/residential/home"
          element={
            <PrivateRoute allowedProfile="residencial">
              <ResidentialHome />
            </PrivateRoute>
          }
        />

        <Route
          path="/residential/create-solicitation"
          element={
            <PrivateRoute allowedProfile="residencial">
              <CreateSolicitation />
            </PrivateRoute>
          }
        />

        <Route
          path="/residential/my-solicitations"
          element={
            <PrivateRoute allowedProfile="residencial">
              <MySolicitations />
            </PrivateRoute>
          }
        />

        {/* Rotas para perfil Coletor */}
        <Route
          path="/collector/solicitations"
          element={
            <PrivateRoute allowedProfile="coletor">
              <CollectorSolicitations />
            </PrivateRoute>
          }
        />

        {/* Qualquer rota inválida → redireciona conforme perfil */}
        <Route
          path="*"
          element={
            perfil === "coletor" ? (
              <Navigate to="/collector/solicitations" replace />
            ) : perfil === "residencial" ? (
              <Navigate to="/residential/home" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
