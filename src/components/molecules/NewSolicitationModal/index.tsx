import './styles.css';

interface NewSolicitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export const NewSolicitationModal = ({
  isOpen,
  onClose,
  onSubmit
}: NewSolicitationModalProps) => {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formulário enviado');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content new-solicitation-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Nova Solicitação de Coleta</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* TODO: ETAPA 3 - Adicionar seleção de materiais */}
            {/* TODO: ETAPA 4 - Adicionar seleção de estado */}
            {/* TODO: ETAPA 5 - Adicionar data de agendamento */}
            {/* TODO: ETAPA 6 - Adicionar observações */}
            <p className="placeholder-text">Campos do formulário serão adicionados nas próximas etapas...</p>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            {/* TODO: ETAPA 7 - Adicionar validação */}
            <button type="submit" className="btn btn-primary">
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
