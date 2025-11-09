import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface PrivateRouteProps {
  children: React.ReactNode;
  allowedProfile?: "residencial" | "coletor";
}

export const PrivateRoute = ({ children, allowedProfile }: PrivateRouteProps) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const userProfile = user.perfil?.toLowerCase();

  if (allowedProfile && userProfile !== allowedProfile) {
    return userProfile === "residencial" ? (
      <Navigate to="/residential/home" replace />
    ) : (
      <Navigate to="/collector/solicitations" replace />
    );
  }

  return <>{children}</>;
};