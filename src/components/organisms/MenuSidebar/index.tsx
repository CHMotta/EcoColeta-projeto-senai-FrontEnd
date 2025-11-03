import React from "react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/atoms/ThemeToggle";
/*import "../../../styles/global.css";*/
import "./styles.css";

const MenuSidebar: React.FC = () => {
  const navigate = useNavigate();

  const raw = localStorage.getItem("user");
  const user = raw ? JSON.parse(raw) : null;
  const perfil = user?.perfil ?? user?.profile ?? "residencial";

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const links =
    perfil === "coletor"
      ? [
          { name: "Solicitações", path: "/solicitacoes" },
          { name: "Logout", action: handleLogout },
        ]
      : [
          { name: "Minhas Solicitações", path: "/minhas-solicitacoes" },
          { name: "Logout", action: handleLogout },
        ];

  return (
    <aside className="menu-sidebar">
      {/* Cabeçalho */}
      <div className="menu-top">
        <div
          className="menu-brand"
          onClick={() => handleNavigate("/dashboard")}
          role="button"
        >
          <h3>EcoColeta</h3>
        </div>

        <div className="menu-theme">
          <ThemeToggle />
        </div>
      </div>

      {/* Links */}
      <nav className="menu-links">
        {links.map((link, index) => (
          <div
            key={index}
            className="menu-link"
            onClick={() =>
              link.action ? link.action() : handleNavigate(link.path)
            }
            role="button"
          >
            <span className="menu-link-text">{link.name}</span>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="menu-footer">
        <small className="menu-user">
          {user ? `Olá, ${user.username}!` : "Usuário não autenticado"}
        </small>
      </div>
    </aside>
  );
};

export { MenuSidebar };
export default MenuSidebar;