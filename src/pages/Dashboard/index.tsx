import React, { useEffect, useState } from "react";
import MenuSidebar from "@/components/organisms/MenuSidebar";
import DashboardCards from "@/components/organisms/DashboardCards";
import { ThemeToggle } from "@/components/atoms/ThemeToggle";
import "./styles.css";

interface Solicitacao {
  id: number;
  tipo: string;
  data: string;
  status: string;
}

interface User {
  username: string;
  perfil: "residencial" | "coletor";
}

const DashboardPage: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);

  useEffect(() => {
    // Carrega usuário do localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    // Mock de solicitações
    const mockSolicitacoes: Solicitacao[] = [
      { id: 1, tipo: "Coleta de Eletrônicos", data: "2024-06-01", status: "Pendente" },
      { id: 2, tipo: "Coleta de Móveis", data: "2024-06-05", status: "Concluído" },
      { id: 3, tipo: "Coleta de Roupas", data: "2024-06-10", status: "Em andamento" },
    ];
    setSolicitacoes(mockSolicitacoes);
  }, []);

  const totalSolicitacoes = solicitacoes.length;
  const concluidasCount = solicitacoes.filter((s) => s.status === "Concluído").length;
  const pendentesCount = solicitacoes.filter((s) => s.status === "Pendente").length;

  return (
    <div className="dashboard-container">
      {/* Menu lateral */}
      <MenuSidebar />

      {/* Botão de alternância de tema */}
      <div className="toggles-container">
        <ThemeToggle />
      </div>

      {/* Conteúdo principal */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          {/* Bem-vindo e subtitulo dinâmicos */}
          <h2 className="dashboard-welcome">
            {user
              ? `Bem-vindo, ${user.username}!`
              : "Bem-vindo ao Sistema de Coletas!"}
          </h2>
          <p className="dashboard-subtitle">
            {user?.perfil === "coletor"
              ? "Acompanhe suas coletas e o status das solicitações."
              : "Gerencie suas solicitações de coleta de forma simples e rápida."}
          </p>
        </header>

        {/* Cards de resumo dinâmicos */}
        {user && (
          <DashboardCards
            perfil={user.perfil}
            solicitacoesCount={totalSolicitacoes}
            concluidasCount={concluidasCount}
            pendentesCount={pendentesCount}
          />
        )}

        {/* Tabela de últimas solicitações */}
        <section className="dashboard-lastest">
          <h3 className="dashboard-section-title">Últimas Solicitações</h3>
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tipo</th>
                  <th>Data</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {solicitacoes.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.tipo}</td>
                    <td>{s.data}</td>
                    <td>
                      <span
                        className={`status-badge status-${s.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {s.status}
                      </span>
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