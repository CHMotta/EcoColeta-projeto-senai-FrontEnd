import { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../contexts/ToastContext';
import { MenuSidebar } from '@organisms/MenuSidebar';
import { SolicitationCard } from '@organisms/SolicitationCard';
import { SolicitationFilters } from '@molecules/SolicitationFilters';
import { FeedbackModal } from '@molecules/FeedbackModal';
import { AddFeedbackModal } from '@molecules/AddFeedbackModal';
import { NewSolicitationModal } from '@molecules/NewSolicitationModal';
import { EditSolicitationModal } from '@molecules/EditSolicitationModal';
import { ThemeToggle } from '@atoms/ThemeToggle';
import { ColorSchemeToggle } from '@atoms/ColorSchemeToggle';
import type { SolicitacaoColeta } from '../../../types/solicitation.types';
import { UserProfile } from '../../../types/user.types';
import { solicitacaoService } from '../../../services/solicitacaoService';
import { getErrorMessage } from '../../../services/api';
import './styles.css';

export const CollectorSolicitationsPage = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [solicitations, setSolicitations] = useState<SolicitacaoColeta[]>([]);
  const [filteredSolicitations, setFilteredSolicitations] = useState<SolicitacaoColeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [filters, setFilters] = useState({
    date: '',
    status: ''
  });
  const [feedbackModal, setFeedbackModal] = useState<{
    isOpen: boolean;
    feedback: string;
    solicitationNumber: number;
  }>({
    isOpen: false,
    feedback: '',
    solicitationNumber: 0
  });
  const [addFeedbackModal, setAddFeedbackModal] = useState<{
    isOpen: boolean;
    solicitationId: number;
  }>({
    isOpen: false,
    solicitationId: 0
  });
  const [isNewSolicitationModalOpen, setIsNewSolicitationModalOpen] = useState(false);
  const [editModal, setEditModal] = useState<{
    isOpen: boolean;
    solicitation: SolicitacaoColeta | null;
  }>({
    isOpen: false,
    solicitation: null
  });

  const isCollectorView = user?.perfil === UserProfile.COLETOR;
  const pageTitle = isCollectorView ? 'Solicitações de Coleta' : 'Minhas Solicitações';

  useEffect(() => {
    loadSolicitations();
  }, []);

  const sortSolicitationsByDate = (solicitations: SolicitacaoColeta[]) => {
    return [...solicitations].sort((a, b) => {
      const dateA = new Date(a.dataSolicitacao).getTime();
      const dateB = new Date(b.dataSolicitacao).getTime();
      return dateB - dateA; 
    });
  };

  const loadSolicitations = async () => {
    setLoading(true);
    setError('');
    try {
      const dados = isCollectorView
        ? await solicitacaoService.getSolicitacoesAguardando()
        : await solicitacaoService.getMinhasSolicitacoes();

      const sortedSolicitations = sortSolicitationsByDate(dados);
      setSolicitations(sortedSolicitations);
      setFilteredSolicitations(sortedSolicitations);
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setError(errorMsg);
      console.error('Erro ao carregar solicitações:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  const handleSearch = () => {
    let filtered = [...solicitations];

    if (filters.date) {
      filtered = filtered.filter(s =>
        s.dataAgenda === filters.date
      );
    }

    if (filters.status) {
      filtered = filtered.filter(s =>
        s.status === filters.status
      );
    }

    setFilteredSolicitations(filtered);
  };

  const handleClear = () => {
    setFilters({ date: '', status: '' });
    setFilteredSolicitations(solicitations);
  };

  const handleNewSolicitation = async (data: any) => {
    try {
      setLoading(true);
      setError('');

      const solicitacaoData = {
        dataAgenda: data.scheduledDate,
        observacoes: data.observations || '',
        usuarioResidencialId: user?.id, 
        itemColeta: data.materials.map((material: any) => ({
          tipoMaterial: material.tipo,
          quantidadeEstimada: material.quantidade,
          qualidade: material.estado
        }))
      };

      await solicitacaoService.criar(solicitacaoData);
      setIsNewSolicitationModalOpen(false);
      toast.success('Solicitação criada com sucesso!');

      await loadSolicitations();
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setError(errorMsg);
      toast.error(`Erro ao criar solicitação: ${errorMsg}`);
      console.error('Erro ao criar nova solicitação:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditSolicitation = async (data: any) => {
    if (!editModal.solicitation) return;

    try {
      setLoading(true);
      setError('');

      const solicitacaoData = {
        dataAgenda: data.scheduledDate,
        observacoes: data.observations || '',
        usuarioResidencialId: user?.id,
        itemColeta: data.materials.map((material: any) => ({
          tipoMaterial: material.tipo,
          quantidadeEstimada: material.quantidade,
          qualidade: material.estado
        }))
      };

      await solicitacaoService.atualizar(editModal.solicitation.id, solicitacaoData);
      setEditModal({ isOpen: false, solicitation: null });
      toast.success('Solicitação editada com sucesso!');

      await loadSolicitations();
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setError(errorMsg);
      toast.error(`Erro ao editar solicitação: ${errorMsg}`);
      console.error('Erro ao editar solicitação:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFeedback = async (feedback: string) => {
    try {
      setLoading(true);
      setError('');

      await solicitacaoService.adicionarFeedback(addFeedbackModal.solicitationId, feedback);
      setAddFeedbackModal({ isOpen: false, solicitationId: 0 });
      toast.success('Feedback adicionado com sucesso!');

      // Recarregar lista
      await loadSolicitations();
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setError(errorMsg);
      toast.error(`Erro ao adicionar feedback: ${errorMsg}`);
      console.error('Erro ao adicionar feedback:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCardAction = async (solicitationId: number, action: 'collect' | 'validate' | 'cancel' | 'edit' | 'viewFeedback' | 'addFeedback') => {
    if (action === 'viewFeedback') {
      const solicitation = solicitations.find(s => s.id === solicitationId);
      if (solicitation && solicitation.feedback) {
        setFeedbackModal({
          isOpen: true,
          feedback: solicitation.feedback,
          solicitationNumber: solicitationId
        });
      }
      return;
    }

    if (action === 'addFeedback') {
      setAddFeedbackModal({
        isOpen: true,
        solicitationId: solicitationId
      });
      return;
    }

    if (action === 'edit') {
      const solicitation = solicitations.find(s => s.id === solicitationId);
      if (solicitation) {
        setEditModal({
          isOpen: true,
          solicitation: solicitation
        });
      }
      return;
    }

    try {
      setLoading(true);
      setError('');

      if (action === 'collect') {
        await solicitacaoService.coletar(solicitationId);
        toast.success('Coleta aceita com sucesso!');
      } else if (action === 'validate') {
        await solicitacaoService.finalizar(solicitationId);
        toast.success('Coleta finalizada com sucesso!');
      } else if (action === 'cancel') {
        await solicitacaoService.cancelar(solicitationId);
        toast.success('Solicitação cancelada com sucesso!');
      }

      await loadSolicitations();
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setError(errorMsg);
      toast.error(`Erro: ${errorMsg}`);
      console.error(`Erro ao executar ação ${action}:`, err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="solicitations-page">
      {/* Menu lateral */}
      <MenuSidebar />

      {/* Botões de tema e esquema de cores */}
      <div className="toggles-container">
        <ThemeToggle />
        <ColorSchemeToggle />
      </div>

      {/* Modal de Feedback (Visualizar) */}
      <FeedbackModal
        isOpen={feedbackModal.isOpen}
        onClose={() => setFeedbackModal({ ...feedbackModal, isOpen: false })}
        feedback={feedbackModal.feedback}
        solicitationNumber={feedbackModal.solicitationNumber}
      />

      {/* Modal de Adicionar Feedback (Coletor) */}
      <AddFeedbackModal
        isOpen={addFeedbackModal.isOpen}
        onClose={() => setAddFeedbackModal({ isOpen: false, solicitationId: 0 })}
        onSubmit={handleAddFeedback}
        solicitationNumber={addFeedbackModal.solicitationId}
      />

      {/* Modal de Nova Solicitação */}
      <NewSolicitationModal
        isOpen={isNewSolicitationModalOpen}
        onClose={() => setIsNewSolicitationModalOpen(false)}
        onSubmit={handleNewSolicitation}
      />

      {/* Modal de Edição de Solicitação */}
      <EditSolicitationModal
        isOpen={editModal.isOpen}
        onClose={() => setEditModal({ isOpen: false, solicitation: null })}
        onSubmit={handleEditSolicitation}
        solicitation={editModal.solicitation}
      />

      {/* Conteúdo principal */}
      <main className="solicitations-main">
        {/* Header */}
        <header className="page-header">
          <div className="header-content">
            <div className="header-text">
              <h1 className="page-title">{pageTitle}</h1>
              <p className="page-subtitle">
                {isCollectorView
                  ? 'Gerencie as coletas disponíveis em sua região'
                  : 'Acompanhe suas solicitações de coleta'
                }
              </p>
            </div>
            {!isCollectorView && (
              <button
                className="btn btn-primary new-solicitation-btn"
                onClick={() => setIsNewSolicitationModalOpen(true)}
              >
                ➕ Nova Solicitação
              </button>
            )}
          </div>
        </header>

        {/* Filtros (apenas para coletor) */}
        {isCollectorView && (
          <SolicitationFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearch={handleSearch}
            onClear={handleClear}
          />
        )}

        {/* Lista de solicitações */}
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Carregando solicitações...</p>
          </div>
        ) : filteredSolicitations.length > 0 ? (
          <div className="solicitations-grid">
            {filteredSolicitations.map((solicitation) => (
              <SolicitationCard
                key={solicitation.id}
                solicitation={solicitation}
                isCollectorView={isCollectorView}
                onAction={(action) => handleCardAction(solicitation.id, action)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>📭 Nenhuma solicitação encontrada</h3>
            <p>Tente ajustar os filtros ou aguarde novas solicitações.</p>
          </div>
        )}
      </main>
    </div>
  );
};
