import { MaterialType, SolicitationStatus } from '../../../types/solicitation.types';
import type { SolicitacaoColeta } from '../../../types/solicitation.types';
import './styles.css';

interface SolicitationCardProps {
  solicitation: SolicitacaoColeta;
  onAction?: (action: 'collect' | 'validate' | 'cancel' | 'edit' | 'viewFeedback') => void;
  isCollectorView?: boolean;
}

const materialIcons: Record<MaterialType, string> = {
  [MaterialType.PLASTICO]: '♻️',
  [MaterialType.VIDRO]: '🍾',
  [MaterialType.PAPEL]: '📄',
  [MaterialType.METAL]: '🔩'
};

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

export const SolicitationCard = ({
  solicitation,
  onAction,
  isCollectorView = true
}: SolicitationCardProps) => {

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  const getTimeIndicator = (dateString: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const targetDate = new Date(dateString);
    targetDate.setHours(0, 0, 0, 0);

    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 0) {
      return `Daqui ${diffDays} ${diffDays === 1 ? 'dia' : 'dias'}`;
    } else if (diffDays < 0) {
      return `Há ${Math.abs(diffDays)} ${Math.abs(diffDays) === 1 ? 'dia' : 'dias'}`;
    } else {
      return 'Hoje';
    }
  };

  const getDateLabel = () => {
    const isCollected = solicitation.status === SolicitationStatus.COLETADA ||
                        solicitation.status === SolicitationStatus.FINALIZADA;
    return isCollected ? 'Coletado em' : 'Agendado para';
  };

  const handleAction = (action: 'collect' | 'validate' | 'cancel' | 'edit' | 'viewFeedback') => {
    if (onAction) {
      onAction(action);
    }
  };

  return (
    <div className="solicitation-card">
      {/* Status Badge */}
      <div className={`status-badge ${statusColors[solicitation.status]}`}>
        {statusLabels[solicitation.status]}
      </div>

      {/* Card Header */}
      <div className="card-header">
        <h3 className="solicitation-number">#{solicitation.id}</h3>
        <div className="date-info">
          <span className="solicitation-date">
            📅 {getDateLabel()} {formatDate(solicitation.dataAgendada)}
          </span>
          <span className="time-indicator">
            ⏱️ {getTimeIndicator(solicitation.dataAgendada)}
          </span>
        </div>
      </div>

      {/* Materials List */}
      <div className="materials-list">
        <h4 className="materials-title">Materiais:</h4>
        <div className="materials-grid">
          {solicitation.itens.map((item) => (
            <div key={item.id} className="material-item">
              <span className="material-icon">{materialIcons[item.tipo]}</span>
              <span className="material-info">
                {item.quantidadeEstimada}kg de {item.tipo.toLowerCase()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* User Info (for collector view) */}
      {isCollectorView && solicitation.usuario && (
        <div className="user-info">
          <p className="user-name">👤 {solicitation.usuario.nomeUsuario}</p>
          {solicitation.usuario.endereco && (
            <p className="user-address">
              📍 {solicitation.usuario.endereco.logradouro}, {solicitation.usuario.endereco.numero}
              {' - '}{solicitation.usuario.endereco.bairro}
            </p>
          )}
        </div>
      )}

      {/* Observations */}
      {solicitation.observacoes && (
        <div className="observations">
          <p className="observations-text">💬 {solicitation.observacoes}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="card-actions">
        {isCollectorView ? (
          <>
            {/* Botões para COLETOR */}
            {solicitation.status === SolicitationStatus.AGUARDANDO && (
              <button
                className="btn btn-primary"
                onClick={() => handleAction('collect')}
              >
                Aceitar Coleta
              </button>
            )}

            {solicitation.status === SolicitationStatus.COLETADA && (
              <button
                className="btn btn-success"
                onClick={() => handleAction('validate')}
              >
                Validar
              </button>
            )}
          </>
        ) : (
          <>
            {/* Botões para RESIDENCIAL */}
            {solicitation.status === SolicitationStatus.AGUARDANDO && (
              <>
                <button
                  className="btn btn-secondary"
                  onClick={() => handleAction('edit')}
                >
                  ✏️ Editar
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleAction('cancel')}
                >
                  ❌ Cancelar
                </button>
              </>
            )}

            {(solicitation.status === SolicitationStatus.COLETADA ||
              solicitation.status === SolicitationStatus.FINALIZADA) &&
              solicitation.feedback && (
                <button
                  className="btn btn-primary"
                  onClick={() => handleAction('viewFeedback')}
                >
                  💬 Ver Feedback
                </button>
              )}
          </>
        )}
      </div>
    </div>
  );
};
