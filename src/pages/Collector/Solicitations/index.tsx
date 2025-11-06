import { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { MenuSidebar } from '@organisms/MenuSidebar';
import { SolicitationCard } from '@organisms/SolicitationCard';
import { SolicitationFilters } from '@molecules/SolicitationFilters';
import { FeedbackModal } from '@molecules/FeedbackModal';
import { NewSolicitationModal } from '@molecules/NewSolicitationModal';
import { ThemeToggle } from '@atoms/ThemeToggle';
import { ColorSchemeToggle } from '@atoms/ColorSchemeToggle';
import { SolicitationStatus, MaterialType, MaterialState } from '../../../types/solicitation.types';
import type { SolicitacaoColeta } from '../../../types/solicitation.types';
import { UserProfile } from '../../../types/user.types';
import './styles.css';

// Mock data - TODO: Remover quando backend estiver integrado
const mockSolicitations: SolicitacaoColeta[] = [
  {
    id: 154545,
    status: SolicitationStatus.AGUARDANDO,
    dataSolicitacao: '2025-10-01T10:00:00',
    dataAgendada: '2025-11-10',
    observacoes: 'Material separado e limpo',
    itens: [
      {
        id: 1,
        tipo: MaterialType.PLASTICO,
        quantidadeEstimada: 12,
        estado: MaterialState.BOM
      },
      {
        id: 2,
        tipo: MaterialType.METAL,
        quantidadeEstimada: 5,
        estado: MaterialState.OTIMO
      }
    ],
    usuario: {
      id: 1,
      nomeUsuario: 'João Silva',
      endereco: {
        logradouro: 'Rua das Flores',
        numero: '123',
        bairro: 'Centro',
        cidade: 'Joinville',
        estado: 'SC'
      }
    }
  },
  {
    id: 154546,
    status: SolicitationStatus.COLETADA,
    dataSolicitacao: '2025-09-28T14:00:00',
    dataAgendada: '2025-11-08',
    feedback: 'Material bem separado',
    itens: [
      {
        id: 3,
        tipo: MaterialType.VIDRO,
        quantidadeEstimada: 8,
        quantidadeValidada: 7.5,
        estado: MaterialState.BOM
      },
      {
        id: 4,
        tipo: MaterialType.PAPEL,
        quantidadeEstimada: 3,
        quantidadeValidada: 3.2,
        estado: MaterialState.OTIMO
      }
    ],
    usuario: {
      id: 2,
      nomeUsuario: 'Maria Santos',
      endereco: {
        logradouro: 'Av. Principal',
        numero: '456',
        bairro: 'América',
        cidade: 'Joinville',
        estado: 'SC'
      }
    }
  },
  {
    id: 154547,
    status: SolicitationStatus.AGUARDANDO,
    dataSolicitacao: '2025-10-02T09:00:00',
    dataAgendada: '2025-11-12',
    observacoes: 'Preferência para coleta pela manhã',
    itens: [
      {
        id: 5,
        tipo: MaterialType.PLASTICO,
        quantidadeEstimada: 6,
        estado: MaterialState.BOM
      },
      {
        id: 6,
        tipo: MaterialType.VIDRO,
        quantidadeEstimada: 4,
        estado: MaterialState.OTIMO
      },
      {
        id: 7,
        tipo: MaterialType.PAPEL,
        quantidadeEstimada: 2,
        estado: MaterialState.BOM
      }
    ],
    usuario: {
      id: 3,
      nomeUsuario: 'Carlos Oliveira',
      endereco: {
        logradouro: 'Rua XV de Novembro',
        numero: '789',
        bairro: 'Bucarein',
        cidade: 'Joinville',
        estado: 'SC'
      }
    }
  }
];

export const CollectorSolicitationsPage = () => {
  const { user } = useAuth();
  const [solicitations, setSolicitations] = useState<SolicitacaoColeta[]>([]);
  const [filteredSolicitations, setFilteredSolicitations] = useState<SolicitacaoColeta[]>([]);
  const [loading, setLoading] = useState(false);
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
  const [isNewSolicitationModalOpen, setIsNewSolicitationModalOpen] = useState(false);

  const isCollectorView = user?.perfil === UserProfile.COLETOR;
  const pageTitle = isCollectorView ? 'Solicitações de Coleta' : 'Minhas Solicitações';

  useEffect(() => {
    loadSolicitations();
  }, []);

  const sortSolicitationsByDate = (solicitations: SolicitacaoColeta[]) => {
    return [...solicitations].sort((a, b) => {
      const dateA = new Date(a.dataSolicitacao).getTime();
      const dateB = new Date(b.dataSolicitacao).getTime();
      return dateB - dateA; // Ordem decrescente (mais recente primeiro)
    });
  };

  const loadSolicitations = async () => {
    setLoading(true);
    try {
      // TODO: Integrar com backend
      // const response = await api.get('/api/solicitacoes');
      // setSolicitations(response.data);

      // Mock temporário
      setTimeout(() => {
        const sortedSolicitations = sortSolicitationsByDate(mockSolicitations);
        setSolicitations(sortedSolicitations);
        setFilteredSolicitations(sortedSolicitations);
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error('Erro ao carregar solicitações:', error);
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
        s.dataAgendada === filters.date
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
    // TODO: Integrar com backend
    console.log('Nova solicitação criada:', data);
    setIsNewSolicitationModalOpen(false);
    // Recarregar lista
    await loadSolicitations();
  };

  const handleCardAction = async (solicitationId: number, action: 'collect' | 'validate' | 'cancel' | 'edit' | 'viewFeedback') => {
    // TODO: Integrar com backend
    console.log(`Ação ${action} para solicitação ${solicitationId}`);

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

    if (action === 'edit') {
      alert(`Editar solicitação #${solicitationId} (Mock - Integrar com backend)`);
      return;
    }

    if (action === 'collect') {
      alert(`Coleta #${solicitationId} aceita! (Mock - Integrar com backend)`);
    } else if (action === 'validate') {
      alert(`Validação da coleta #${solicitationId} iniciada! (Mock - Integrar com backend)`);
    } else if (action === 'cancel') {
      alert(`Solicitação #${solicitationId} cancelada! (Mock - Integrar com backend)`);
    }

    // Recarregar lista
    await loadSolicitations();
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

      {/* Modal de Feedback */}
      <FeedbackModal
        isOpen={feedbackModal.isOpen}
        onClose={() => setFeedbackModal({ ...feedbackModal, isOpen: false })}
        feedback={feedbackModal.feedback}
        solicitationNumber={feedbackModal.solicitationNumber}
      />

      {/* Modal de Nova Solicitação */}
      <NewSolicitationModal
        isOpen={isNewSolicitationModalOpen}
        onClose={() => setIsNewSolicitationModalOpen(false)}
        onSubmit={handleNewSolicitation}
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
