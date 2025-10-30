import { forwardRef } from 'react';
import type { SelectHTMLAttributes } from 'react';
import './styles.css';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, required, ...props }, ref) => {
    return (
      <div className="select-wrapper">
        <label className="select-label">
          {label} {required && <span className="required">*</span>}
        </label>
        <select
          ref={ref}
          className={`select ${error ? 'select-error' : ''}`}
          {...props}
        >
          <option value="">Selecione...</option>
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <span className="select-error-message">{error}</span>}
      </div>
    );
  }
);

Select.displayName = 'Select';
