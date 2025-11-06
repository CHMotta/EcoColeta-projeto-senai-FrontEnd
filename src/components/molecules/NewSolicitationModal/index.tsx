import { useState } from 'react';
import { MaterialType, MaterialState } from '../../../types/solicitation.types';
import './styles.css';

interface NewSolicitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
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

export const NewSolicitationModal = ({
  isOpen,
  onClose,
  onSubmit
}: NewSolicitationModalProps) => {
  const [materials, setMaterials] = useState<MaterialQuantity[]>([
    { tipo: MaterialType.PLASTICO, quantidade: 0, estado: MaterialState.BOM },
    { tipo: MaterialType.VIDRO, quantidade: 0, estado: MaterialState.BOM },
    { tipo: MaterialType.PAPEL, quantidade: 0, estado: MaterialState.BOM },
    { tipo: MaterialType.METAL, quantidade: 0, estado: MaterialState.BOM }
  ]);

  if (!isOpen) return null;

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
    console.log('Formulário enviado', { materials });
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

            {/* TODO: ETAPA 5 - Adicionar data de agendamento */}
            {/* TODO: ETAPA 6 - Adicionar observações */}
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
