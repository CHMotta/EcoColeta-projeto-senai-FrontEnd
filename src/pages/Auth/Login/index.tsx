import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { Input } from '@atoms/Input';
import { ThemeToggle } from '@atoms/ThemeToggle';
import { ColorSchemeToggle } from '@atoms/ColorSchemeToggle';
import { WaveBackground } from '@atoms/WaveBackground';
import { getErrorMessage } from '../../../services/api';
import './styles.css';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (generalError) {
      setGeneralError('');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.username) newErrors.username = 'Nome de usuário obrigatório';
    if (!formData.password) newErrors.password = 'Senha obrigatória';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      setGeneralError('');

      try {
        await login(formData.username, formData.password);
        setLoading(false);
        navigate('/dashboard');
      } catch (error) {
        const errorMessage = getErrorMessage(error);
        setGeneralError(errorMessage);
        setLoading(false);
      }
    }
  };

  return (
    <div className="login-page">
      <WaveBackground />

      {/* Toggles no canto superior direito */}
      <div className="toggles-container">
        <ThemeToggle />
        <ColorSchemeToggle />
      </div>

      <div className="login-container">
        <div className="login-card">
          {/* Header */}
          <div className="login-header">
            <h1 className="login-title">EcoColeta</h1>
            <p className="login-subtitle">Faça login na sua conta</p>
          </div>

          {/* Form */}
          <form className="login-form" onSubmit={handleSubmit}>
            <Input
              label="Nome de usuário"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              error={errors.username}
              required
              placeholder="Digite seu nome de usuário"
              icon={<>👤</>}
            />

            <Input
              label="Senha"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
              required
              placeholder="Digite sua senha"
              icon={<>🔒</>}
            />

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || !formData.username || !formData.password}
              >
                {loading ? 'Entrando...' : 'Logar'}
              </button>
            </div>
          </form>

          {/* Mensagem de erro geral */}
          {generalError && (
            <p className="error-message-general">{generalError}</p>
          )}

          {/* Link para cadastro */}
          <p className="signup-link">
            Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
          </p>
        </div>
      </div>
    </div>
  );
};