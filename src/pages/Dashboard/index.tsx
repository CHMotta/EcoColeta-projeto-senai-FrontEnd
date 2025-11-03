import React, { useEffect, useState } from "react";
import MenuSidebar from "@/components/organisms/MenuSidebar";
import { DashboardCard } from "@/components/organisms/DashboardCards";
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
    const stored = localStorage.getItem("user");
    if (stored) {
      setUser(JSON.parse(stored));
    }

    // Mock fetch solicitacoes
    const mockSolicitacoes: Solicitacao[] = [
      { id: 1, tipo: "Coleta de Eletrônicos", data: "2024-06-01", status: "Pendente" },
      { id: 2, tipo: "Coleta de Móveis", data: "2024-06-05", status: "Concluído" },
      { id: 3, tipo: "Coleta de Roupas", data: "2024-06-10", status: "Em andamento" },
    ];
    setSolicitacoes(mockSolicitacoes);
  }, []);

  return (
    <div className="dashboard-container">
      <MenuSidebar />

      <main className="dashboard-main">
        <h2 className="dashboard-welcome">
          {user?.username
            ? `Seja bem-vindo ao Sistema de Coletas, ${user.username}!`
            : "Seja bem-vindo ao Sistema de Coletas!"}
        </h2>

        {/*cards de resumo */}

        <section className="dashboard-cards">
          <DashboardCard title="Total de Solicitações" value={12} icon={"📦"} />
          <DashboardCard title="Materiais Coletados" value={45} icon={"♻️"} />
          <DashboardCard title="Coletas Pendentes" value={3} icon={"⏳"} />
        </section>

        {/* ultimas solicitações */}

        <section className="dashboard-lastest">
          <h3>Últimas Solicitações</h3>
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
              {solicitacoes.map((solicitacao) => (
                <tr key={solicitacao.id}>
                  <td>{solicitacao.id}</td>
                  <td>{solicitacao.tipo}</td>
                  <td>{solicitacao.data}</td>
                  <td>{solicitacao.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
export default DashboardPage;
