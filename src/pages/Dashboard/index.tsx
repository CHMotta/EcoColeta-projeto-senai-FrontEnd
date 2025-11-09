import React, { useEffect, useState } from "react";
import MenuSidebar from "@/components/organisms/MenuSidebar";
import DashboardCards from "@/components/organisms/DashboardCards";
import { ThemeToggle } from "@/components/atoms/ThemeToggle";
import { ColorSchemeToggle } from "@/components/atoms/ColorSchemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { solicitacaoService } from "@/services/solicitacaoService";
import type { SolicitacaoColeta } from "@/types/solicitation.types";
import { SolicitationStatus } from "@/types/solicitation.types";
import { getErrorMessage } from "@/services/api";
import "./styles.css";

const statusColors: Record<SolicitationStatus, string> = {
  [SolicitationStatus.AGUARDANDO]: 'status-waiting',
  [SolicitationStatus.COLETADA]: 'status-collected',
  [SolicitationStatus.FINALIZADA]: 'status-finished',
  [SolicitationStatus.CANCELADA]: 'status-cancelled'
};

const statusLabels: Record<SolicitationStatus, string> = {
  [SolicitationStatus.AGUARDANDO]: 'Aguardando',
  [SolicitationStatus.COLETADA]: 'Coletada',
  [SolicitationStatus.FINALIZADA]: 'Finalizada',
  [SolicitationStatus.CANCELADA]: 'Cancelada'
};

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoColeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  const formatDate = (dateString: string) => {
    // Parse date without timezone issues
    const [year, month, day] = dateString.split('-');
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    return date.toLocaleDateString('pt-BR');
  };

  useEffect(() => {
    const fetchSolicitacoes = async () => {
      if (!user) return;

      try {
        setLoading(true);
        setError("");

        const dados = user.perfil?.toLowerCase() === "coletor"
          ? await solicitacaoService.getSolicitacoesAguardando()
          : await solicitacaoService.getMinhasSolicitacoes();

        setSolicitacoes(dados);
      } catch (err) {
        const errorMsg = getErrorMessage(err);
        setError(errorMsg);
        console.error("Erro ao buscar solicitações:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSolicitacoes();
  }, [user]);

  const totalSolicitacoes = solicitacoes.length;
  const aguardandoCount = solicitacoes.filter(s => s.status === "AGUARDANDO").length;
  const coletadasCount = solicitacoes.filter(s => s.status === "COLETADA" || s.status === "FINALIZADA").length;
  const canceladasCount = solicitacoes.filter(s => s.status === "CANCELADA").length;

  if (loading) {
    return (
      <div className="dashboard-container">
        <MenuSidebar />
        <main className="dashboard-main">
          <p>Carregando solicitações...</p>
        </main>
      </div>
    );
  }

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
            {user ? `Bem-vindo, ${user.nomeUsuario}!` : "Bem-vindo ao Sistema de Coletas!"}
          </h2>
          <p className="dashboard-subtitle">
            {user?.perfil?.toLowerCase() === "coletor"
              ? "Acompanhe suas coletas e o status das solicitações."
              : "Gerencie suas solicitações de coleta de forma simples e rápida."}
          </p>
        </header>

        {/* Cards de resumo */}
        {user && (
          <DashboardCards
            perfil={user.perfil?.toLowerCase() as "residencial" | "coletor"}
            solicitacoesCount={totalSolicitacoes}
            concluidasCount={coletadasCount}
            pendentesCount={aguardandoCount}
          />
        )}

        {/* Lista de solicitações */}
        <section className="dashboard-lastest">
          <h3 className="dashboard-section-title">Últimas Solicitações</h3>

          {error && (
            <div className="error-message">
              <p>Erro ao carregar solicitações: {error}</p>
            </div>
          )}

          {!error && solicitacoes.length === 0 && (
            <p>Nenhuma solicitação encontrada.</p>
          )}

          {!error && solicitacoes.length > 0 && (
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
                      <td>#{s.id}</td>
                      <td>{s.usuarioResidencial?.nomeUsuario ?? "—"}</td>
                      <td>{formatDate(s.dataAgenda)}</td>
                      <td>
                        <span className={`status-badge ${statusColors[s.status]}`}>
                          {statusLabels[s.status]}
                        </span>
                      </td>
                      <td>
                        {s.itemColeta.map((item, i) => (
                          <span key={item.id}>
                            {item.tipoMaterial} ({item.quantidadeEstimada}kg)
                            {i < s.itemColeta.length - 1 && ", "}
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;