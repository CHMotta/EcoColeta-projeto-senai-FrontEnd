import React, { useEffect, useState } from "react";
import MenuSidebar from "@/components/organisms/MenuSidebar";
import DashboardCards from "@/components/organisms/DashboardCards";
import { ThemeToggle } from "@/components/atoms/ThemeToggle";
import { ColorSchemeToggle } from "@/components/atoms/ColorSchemeToggle";
import { solicitacoesMock } from "@/data/solicitacoesMock";
import "./styles.css";

interface User {
  username: string;
  perfil: "residencial" | "coletor";
}

const DashboardPage: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [solicitacoes, setSolicitacoes] = useState<Solicitacoes[]>([]);

  useEffect(() => {
    // Carrega usuário logado do localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    // Mock de solicitações
    setSolicitacoes(solicitacoesMock);
  }, []);

  // Contadores
  const totalSolicitacoes = solicitacoes.length;
  const aguardandoCount = solicitacoes.filter(s => s.status === "AGUARDANDO").length;
  const coletadasCount = solicitacoes.filter(s => s.status === "COLETADO" || s.status === "FINALIZADA").length;
  const canceladasCount = solicitacoes.filter(s => s.status === "CANCELADA").length;

  return (
    <div className="dashboard-container">
      {/* Menu lateral fixo */}
      <MenuSidebar />

      {/* Botões de tema e esquema de cores */}
      <div className="toggles-container">
        <ThemeToggle />
        <ColorSchemeToggle />
      </div>

      {/* Conteúdo principal */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h2 className="dashboard-welcome">
            {user ? `Bem-vindo, ${user.username}!` : "Bem-vindo ao Sistema de Coletas!"}
          </h2>
          <p className="dashboard-subtitle">
            {user?.perfil === "coletor"
              ? "Acompanhe suas coletas e o status das solicitações."
              : "Gerencie suas solicitações de coleta de forma simples e rápida."}
          </p>
        </header>

        {/* Cards de resumo */}
        {user && (
          <DashboardCards
            perfil={user.perfil}
            solicitacoesCount={totalSolicitacoes}
            concluidasCount={coletadasCount}
            pendentesCount={aguardandoCount}
          />
        )}

        {/* Lista de solicitações */}
        <section className="dashboard-lastest">
          <h3 className="dashboard-section-title">Últimas Solicitações</h3>
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Usuário</th>
                  <th>Data Agendada</th>
                  <th>Status</th>
                  <th>Materiais</th>
                </tr>
              </thead>
              <tbody>
                {solicitacoes.map((s) => (
                  <tr key={s.id}>
                    <td>{s.numero}</td>
                    <td>{s.usuarioNome ?? "—"}</td>
                    <td>{new Date(s.dataAgendada).toLocaleDateString("pt-BR")}</td>
                    <td>
                      <span
                        className={`status-badge status-${s.status.toLowerCase()}`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td>
                      {s.materiais.map((m, i) => (
                        <span key={i}>
                          {m.tipo} ({m.quantidadeKg}kg)
                          {i < s.materiais.length - 1 && ", "}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;