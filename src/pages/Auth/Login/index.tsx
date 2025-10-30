import { useState } from 'react';
import type { FormEvent } from 'react';
import { Input } from '@atoms/Input';
import { ThemeToggle } from '@atoms/ThemeToggle';
import { ColorSchemeToggle } from '@atoms/ColorSchemeToggle';
import { WaveBackground } from '@atoms/WaveBackground';
import './styles.css';

export const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.username) newErrors.username = 'Nome de usuário obrigatório';
    if (!formData.password) newErrors.password = 'Senha obrigatória';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Formulário válido:', formData);
      // Integração com backend 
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
              <button type="submit" className="btn btn-primary">
                Logar
              </button>
            </div>
          </form>

          {/* Link para cadastro */}
          <p className="signup-link">
            Ainda não tem conta? <a href="/cadastro">Cadastre-se</a>
          </p>
        </div>
      </div>
    </div>
  );
};
