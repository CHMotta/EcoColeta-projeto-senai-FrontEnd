import React, { useEffect, useState } from "react";
import MenuSidebar from "@/components/organisms/MenuSidebar";
import "./styles.css";

interface Solicitacao {
  id: number;
  tipo: string;
  data: string;
  status: string;
}

interface User {
  username: string;
  perfil: string;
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

  return (
    <div className="dashboard-container">
      {/* Menu lateral */}
      <MenuSidebar />

      {/* Conteúdo principal */}
      <main className="dashboard-main">
        <h2 className="dashboard-welcome">
          {user ? `Seja bem-vindo ao Sistema de Coletas, ${user.username}!` : "Bem-vindo ao Sistema de Coletas!"}
        </h2>

        {/* Cards de resumo */}
        <section className="dashboard-cards">
          <div className="dashboard-card">
            <span>📦</span>
            <h3>Total de Solicitações</h3>
            <p>12</p>
          </div>
          <div className="dashboard-card">
            <span>♻️</span>
            <h3>Materiais Coletados</h3>
            <p>45</p>
          </div>
          <div className="dashboard-card">
            <span>⏳</span>
            <h3>Coletas Pendentes</h3>
            <p>3</p>
          </div>
        </section>

        {/* Tabela de últimas solicitações */}
        <section className="dashboard-lastest">
          <h3>Últimas Solicitações</h3>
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
                    <td>{s.status}</td>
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