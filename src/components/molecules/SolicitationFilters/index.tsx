import { Input } from '@atoms/Input';
import { Select } from '@atoms/Select';
import { SolicitationStatus } from '../../../types/solicitation.types';
import type { ChangeEvent } from 'react';
import './styles.css';

interface FiltersData {
  date: string;
  status: string;
}

interface SolicitationFiltersProps {
  filters: FiltersData;
  onFilterChange: (filters: FiltersData) => void;
  onSearch: () => void;
  onClear: () => void;
}

export const SolicitationFilters = ({
  filters,
  onFilterChange,
  onSearch,
  onClear
}: SolicitationFiltersProps) => {

  const statusOptions = [
    { value: '', label: 'Todos os status' },
    { value: SolicitationStatus.AGUARDANDO, label: 'Aguardando' },
    { value: SolicitationStatus.COLETADA, label: 'Coletada' },
    { value: SolicitationStatus.FINALIZADA, label: 'Finalizada' },
    { value: SolicitationStatus.CANCELADA, label: 'Cancelada' }
  ];

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, date: e.target.value });
  };

  const handleStatusChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, status: e.target.value });
  };

  return (
    <div className="solicitation-filters">
      <h2 className="filters-title">🔍 Filtros de Busca</h2>

      <div className="filters-content">
        <div className="filters-grid">
          <Input
            label="Data da Coleta"
            type="date"
            name="date"
            value={filters.date}
            onChange={handleDateChange}
            icon={<>📅</>}
          />

          <Select
            label="Status"
            name="status"
            value={filters.status}
            onChange={handleStatusChange}
            options={statusOptions}
          />
        </div>

        <div className="filters-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClear}
          >
            Limpar
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onSearch}
          >
            Buscar
          </button>
        </div>
      </div>
    </div>
  );
};
