import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import './styles.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, required, ...props }, ref) => {
    return (
      <div className="input-wrapper">
        <label className="input-label">
          {label} {required && <span className="required">*</span>}
        </label>
        <div className="input-container">
          {icon && <span className="input-icon">{icon}</span>}
          <input
            ref={ref}
            className={`input ${error ? 'input-error' : ''} ${icon ? 'with-icon' : ''}`}
            {...props}
          />
        </div>
        {error && <span className="input-error-message">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
