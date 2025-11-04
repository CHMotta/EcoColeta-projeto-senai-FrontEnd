import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  children: React.ReactNode;
  allowedProfile?: "residencial" | "coletor";
}

export const PrivateRoute = ({ children, allowedProfile }: PrivateRouteProps) => {
  const raw = localStorage.getItem("user");
  const user = raw ? JSON.parse(raw) : null;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedProfile && user.perfil !== allowedProfile) {
    // Se o usuário tenta acessar uma rota que não é do seu perfil
    return user.perfil === "residencial" ? (
      <Navigate to="/residential/home" replace />
    ) : (
      <Navigate to="/collector/solicitations" replace />
    );
  }

  return <>{children}</>;
};