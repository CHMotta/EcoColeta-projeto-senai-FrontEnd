import { MaterialType, SolicitationStatus } from '../../../types/solicitation.types';
import type { SolicitacaoColeta } from '../../../types/solicitation.types';
import './styles.css';

interface SolicitationCardProps {
  solicitation: SolicitacaoColeta;
  onAction?: (action: 'collect' | 'validate' | 'cancel') => void;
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

  const handleAction = (action: 'collect' | 'validate' | 'cancel') => {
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
        <span className="solicitation-date">
          📅 {formatDate(solicitation.dataAgendada)}
        </span>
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
        {/* Botões para COLETOR */}
        {solicitation.status === SolicitationStatus.AGUARDANDO && isCollectorView && (
          <button
            className="btn btn-primary"
            onClick={() => handleAction('collect')}
          >
            Coletar
          </button>
        )}

        {solicitation.status === SolicitationStatus.COLETADA && isCollectorView && (
          <button
            className="btn btn-success"
            onClick={() => handleAction('validate')}
          >
            Validar
          </button>
        )}

        {/* Botões para RESIDENCIAL */}
        {!isCollectorView && solicitation.status === SolicitationStatus.AGUARDANDO && (
          <button
            className="btn btn-danger"
            onClick={() => handleAction('cancel')}
          >
            Cancelar
          </button>
        )}

        {!isCollectorView && solicitation.status === SolicitationStatus.FINALIZADA && solicitation.feedback && (
          <div className="feedback-box">
            <strong>Feedback:</strong> {solicitation.feedback}
          </div>
        )}
      </div>
    </div>
  );
};
