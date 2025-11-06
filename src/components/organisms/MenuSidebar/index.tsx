import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  ClipboardList,
  LogOut,
  Truck,
  User,
} from "lucide-react"; // Ícones modernos
import "./styles.css";

const MenuSidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const raw = localStorage.getItem("user");
  const user = raw ? JSON.parse(raw) : null;
  const perfil = user?.perfil?.toLowerCase() ?? "residencial";

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Links dinâmicos conforme o perfil
  const links =
    perfil === "coletor"
      ? [
          { name: "Dashboard", path: "/dashboard", icon: <Home /> },
          { name: "Solicitações", path: "/solicitacoes", icon: <ClipboardList /> },
        ]
      : [
          { name: "Dashboard", path: "/dashboard", icon: <Home /> },
          { name: "Minhas Solicitações", path: "/minhas-solicitacoes", icon: <Truck /> },
          { name: "Perfil", path: "/perfil", icon: <User /> },
        ];

  return (
    <aside className="menu-wrapper">
  <div className="menu-sidebar">
    {/* ===== TOPO ===== */}
    <div className="menu-logo" onClick={() => handleNavigate("/dashboard")}>
      EcoColeta
    </div>

    {/* ===== USUÁRIO ===== */}
    <div className="menu-user">
      {user ? (
        <small>Olá, {user.nomeUsuario}!</small>
      ) : (
        <small>Usuário não autenticado</small>
      )}
    </div>

    {/* ===== LISTA DE LINKS ===== */}
    <nav className="menu-list">
      {links.map((link, index) => (
        <div
          key={index}
          className={`menu-item ${
            location.pathname === link.path ? "active" : ""
          }`}
          onClick={() => handleNavigate(link.path)}
        >
          {link.icon}
          <span>{link.name}</span>
        </div>
      ))}
    </nav>

    {/* ===== RODAPÉ ===== */}
    <div className="menu-footer">
      <div className="menu-item menu-logout" onClick={handleLogout}>
        <LogOut />
        <span>Sair</span>
      </div>
    </div>
  </div>
</aside>
  );
};

export { MenuSidebar };
export default MenuSidebar;