import { useState } from 'react';
import './styles.css';

interface AddFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (feedback: string) => void;
  solicitationNumber: number;
}

export const AddFeedbackModal = ({
  isOpen,
  onClose,
  onSubmit,
  solicitationNumber
}: AddFeedbackModalProps) => {
  const [feedback, setFeedback] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!feedback.trim()) {
      alert('Por favor, adicione um feedback antes de enviar');
      return;
    }

    onSubmit(feedback);
    setFeedback(''); // Limpa o campo após enviar
  };

  const handleClose = () => {
    setFeedback(''); // Limpa o campo ao fechar
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Adicionar Feedback</h2>
          <button className="modal-close" onClick={handleClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="feedback-info">
              <span className="feedback-label">Solicitação #</span>
              <span className="feedback-number">{solicitationNumber}</span>
            </div>

            <div className="form-group">
              <label htmlFor="feedback" className="form-label">
                Observações sobre a coleta:
              </label>
              <textarea
                id="feedback"
                className="form-textarea"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Ex: Materiais bem separados, embalagens limpas..."
                rows={5}
                maxLength={500}
              />
              <span className="char-count">{feedback.length}/500 caracteres</span>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={handleClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              💬 Enviar Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
