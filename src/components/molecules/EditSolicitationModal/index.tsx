import { useState, useEffect } from 'react';
import { MaterialType, MaterialState } from '../../../types/solicitation.types';
import type { SolicitacaoColeta } from '../../../types/solicitation.types';
import './styles.css';

interface EditSolicitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  solicitation: SolicitacaoColeta | null;
}

interface MaterialQuantity {
  tipo: MaterialType;
  quantidade: number;
  estado: MaterialState;
}

const materialIcons: Record<MaterialType, string> = {
  [MaterialType.PLASTICO]: '♻️',
  [MaterialType.VIDRO]: '🍾',
  [MaterialType.PAPEL]: '📄',
  [MaterialType.METAL]: '🔩'
};

const materialLabels: Record<MaterialType, string> = {
  [MaterialType.PLASTICO]: 'Plástico',
  [MaterialType.VIDRO]: 'Vidro',
  [MaterialType.PAPEL]: 'Papel',
  [MaterialType.METAL]: 'Metal'
};

const stateLabels: Record<MaterialState, string> = {
  [MaterialState.RUIM]: 'Ruim',
  [MaterialState.BOM]: 'Bom',
  [MaterialState.OTIMO]: 'Ótimo'
};

const stateIcons: Record<MaterialState, string> = {
  [MaterialState.RUIM]: '😟',
  [MaterialState.BOM]: '😊',
  [MaterialState.OTIMO]: '🤩'
};

export const EditSolicitationModal = ({
  isOpen,
  onClose,
  onSubmit,
  solicitation
}: EditSolicitationModalProps) => {
  const [materials, setMaterials] = useState<MaterialQuantity[]>([
    { tipo: MaterialType.PLASTICO, quantidade: 0, estado: MaterialState.BOM },
    { tipo: MaterialType.VIDRO, quantidade: 0, estado: MaterialState.BOM },
    { tipo: MaterialType.PAPEL, quantidade: 0, estado: MaterialState.BOM },
    { tipo: MaterialType.METAL, quantidade: 0, estado: MaterialState.BOM }
  ]);
  const [scheduledDate, setScheduledDate] = useState('');
  const [observations, setObservations] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Pré-popular campos quando a solicitação mudar
  useEffect(() => {
    if (solicitation) {
      // Pré-popular data
      setScheduledDate(solicitation.dataAgenda);

      // Pré-popular observações
      setObservations(solicitation.observacoes || '');

      // Pré-popular materiais
      const updatedMaterials = materials.map(material => {
        const existingItem = solicitation.itemColeta.find(
          item => item.tipoMaterial === material.tipo
        );

        if (existingItem) {
          return {
            tipo: material.tipo,
            quantidade: existingItem.quantidadeEstimada,
            estado: existingItem.qualidade
          };
        }

        return material;
      });

      setMaterials(updatedMaterials);
    }
  }, [solicitation]);

  if (!isOpen || !solicitation) return null;

  // Data mínima: hoje
  const today = new Date().toISOString().split('T')[0];

  const handleQuantityChange = (tipo: MaterialType, delta: number) => {
    setMaterials(prev =>
      prev.map(m =>
        m.tipo === tipo
          ? { ...m, quantidade: Math.max(0, m.quantidade + delta) }
          : m
      )
    );
  };

  const handleStateChange = (tipo: MaterialType, estado: MaterialState) => {
    setMaterials(prev =>
      prev.map(m =>
        m.tipo === tipo
          ? { ...m, estado }
          : m
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validação: Pelo menos um material deve ter quantidade > 0
    const hasMaterials = materials.some(m => m.quantidade > 0);
    if (!hasMaterials) {
      setErrorMessage('Selecione pelo menos um material para coleta');
      return;
    }

    // Validação: Data obrigatória
    if (!scheduledDate) {
      setErrorMessage('Selecione a data de agendamento');
      return;
    }

    // Filtrar apenas materiais com quantidade > 0
    const selectedMaterials = materials.filter(m => m.quantidade > 0);

    // Preparar dados para envio
    const formData = {
      materials: selectedMaterials,
      scheduledDate,
      observations: observations.trim()
    };

    onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content new-solicitation-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Editar Solicitação #{solicitation.id}</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Seleção de Materiais */}
            <div className="form-section">
              <h3 className="section-title">Materiais para Coleta</h3>
              <p className="section-subtitle">Selecione os materiais e suas quantidades estimadas (em kg)</p>

              <div className="materials-selector">
                {materials.map((material) => (
                  <div key={material.tipo} className="material-selector-item">
                    <div className="material-info-row">
                      <span className="material-icon-large">{materialIcons[material.tipo]}</span>
                      <span className="material-label">{materialLabels[material.tipo]}</span>
                    </div>

                    <div className="quantity-controls">
                      <button
                        type="button"
                        className="qty-btn qty-btn-minus"
                        onClick={() => handleQuantityChange(material.tipo, -1)}
                        disabled={material.quantidade === 0}
                      >
                        −
                      </button>

                      <div className="quantity-display">
                        <span className="quantity-value">{material.quantidade}</span>
                        <span className="quantity-unit">kg</span>
                      </div>

                      <button
                        type="button"
                        className="qty-btn qty-btn-plus"
                        onClick={() => handleQuantityChange(material.tipo, 1)}
                      >
                        +
                      </button>
                    </div>

                    {/* Estado do Material (apenas se quantidade > 0) */}
                    {material.quantidade > 0 && (
                      <div className="state-selector">
                        <p className="state-label">Estado do material:</p>
                        <div className="state-options">
                          {[MaterialState.RUIM, MaterialState.BOM, MaterialState.OTIMO].map((estado) => (
                            <button
                              key={estado}
                              type="button"
                              className={`state-btn ${material.estado === estado ? 'state-btn-active' : ''}`}
                              onClick={() => handleStateChange(material.tipo, estado)}
                            >
                              <span className="state-icon">{stateIcons[estado]}</span>
                              <span className="state-text">{stateLabels[estado]}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Data de Agendamento */}
            <div className="form-section">
              <h3 className="section-title">Data de Agendamento</h3>
              <p className="section-subtitle">Escolha a data desejada para a coleta</p>

              <div className="date-input-wrapper">
                <label htmlFor="scheduled-date" className="date-label">
                  📅 Data da Coleta
                </label>
                <input
                  type="date"
                  id="scheduled-date"
                  className="date-input"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  min={today}
                  required
                />
              </div>
            </div>

            {/* Observações */}
            <div className="form-section">
              <h3 className="section-title">Observações</h3>
              <p className="section-subtitle">Informações adicionais sobre a coleta (opcional)</p>

              <div className="textarea-wrapper">
                <label htmlFor="observations" className="textarea-label">
                  💬 Observações
                </label>
                <textarea
                  id="observations"
                  className="textarea-input"
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Ex: Material já separado e limpo, portão azul, etc."
                  rows={4}
                  maxLength={500}
                />
                <span className="char-counter">
                  {observations.length}/500 caracteres
                </span>
              </div>
            </div>

            {/* Mensagem de Erro */}
            {errorMessage && (
              <div className="error-message">
                ⚠️ {errorMessage}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
