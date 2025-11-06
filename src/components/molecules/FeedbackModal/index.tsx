import './styles.css';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: string;
  solicitationNumber: number;
}

export const FeedbackModal = ({
  isOpen,
  onClose,
  feedback,
  solicitationNumber
}: FeedbackModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Feedback do Coletor</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="feedback-info">
            <span className="feedback-label">Solicitação #</span>
            <span className="feedback-number">{solicitationNumber}</span>
          </div>

          <div className="feedback-text-container">
            <h3 className="feedback-subtitle">Observações do Coletor:</h3>
            <p className="feedback-text">{feedback}</p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
