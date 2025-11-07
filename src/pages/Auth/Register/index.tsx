import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '@atoms/Input';
import { Select } from '@atoms/Select';
import { ThemeToggle } from '@atoms/ThemeToggle';
import { ColorSchemeToggle } from '@atoms/ColorSchemeToggle';
import { WaveBackground } from '@atoms/WaveBackground';
import { authService } from '../../../services/authService';
import { getErrorMessage } from '../../../services/api';
import './styles.css';

const estados = [
  { value: 'AC', label: 'Acre' },
  { value: 'AL', label: 'Alagoas' },
  { value: 'AP', label: 'Amapá' },
  { value: 'AM', label: 'Amazonas' },
  { value: 'BA', label: 'Bahia' },
  { value: 'CE', label: 'Ceará' },
  { value: 'DF', label: 'Distrito Federal' },
  { value: 'ES', label: 'Espírito Santo' },
  { value: 'GO', label: 'Goiás' },
  { value: 'MA', label: 'Maranhão' },
  { value: 'MT', label: 'Mato Grosso' },
  { value: 'MS', label: 'Mato Grosso do Sul' },
  { value: 'MG', label: 'Minas Gerais' },
  { value: 'PA', label: 'Pará' },
  { value: 'PB', label: 'Paraíba' },
  { value: 'PR', label: 'Paraná' },
  { value: 'PE', label: 'Pernambuco' },
  { value: 'PI', label: 'Piauí' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'RN', label: 'Rio Grande do Norte' },
  { value: 'RS', label: 'Rio Grande do Sul' },
  { value: 'RO', label: 'Rondônia' },
  { value: 'RR', label: 'Roraima' },
  { value: 'SC', label: 'Santa Catarina' },
  { value: 'SP', label: 'São Paulo' },
  { value: 'SE', label: 'Sergipe' },
  { value: 'TO', label: 'Tocantins' },
];

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Dados da Conta
    username: '',
    password: '',
    confirmPassword: '',
    // Endereço
    cep: '',
    logradouro: '',
    estado: '',
    cidade: '',
    bairro: '',
    numero: '',
    complemento: '',
    // GeoLocalização
    latitude: '',
    longitude: '',
    confirmLocation: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleCepSearch = async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, '');

    if (cleanCep.length === 8) {
      setLoading(true);

      try {
        const viaCepResponse = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        const viaCepData = await viaCepResponse.json();

        if (!viaCepData.erro) {
          let latitude = '';
          let longitude = '';

          try {
            const geoResponse = await fetch(`https://cep.awesomeapi.com.br/json/${cleanCep}`);
            const geoData = await geoResponse.json();

            if (geoData && geoData.lat && geoData.lng) {
              latitude = geoData.lat;
              longitude = geoData.lng;
            }
          } catch (geoError) {
            console.error('Não foi possível obter coordenadas automaticamente');
          }

          setFormData(prev => ({
            ...prev,
            logradouro: viaCepData.logradouro,
            estado: viaCepData.uf,
            cidade: viaCepData.localidade,
            bairro: viaCepData.bairro,
            latitude: latitude,
            longitude: longitude,
            confirmLocation: false
          }));
        }
      } catch (error) {
        console.error('Erro ao buscar CEP:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    if (name === 'cep') {
      const cleanCep = value.replace(/\D/g, '');
      if (cleanCep.length === 8) {
        handleCepSearch(value);
      }
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.username) newErrors.username = 'Nome de usuário obrigatório';
      if (!formData.password) newErrors.password = 'Senha obrigatória';
      if (formData.password.length < 10) newErrors.password = 'Senha deve ter no mínimo 10 caracteres';
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'As senhas não coincidem';
      }
    } else if (step === 2) {
      if (!formData.cep) newErrors.cep = 'CEP obrigatório';
      if (!formData.numero) newErrors.numero = 'Número obrigatório';
      if (!formData.estado) newErrors.estado = 'Estado obrigatório';
    } else if (step === 3) {
      if (formData.latitude && !formData.longitude) {
        newErrors.longitude = 'Longitude obrigatória quando latitude é informada';
      }
      if (formData.longitude && !formData.latitude) {
        newErrors.latitude = 'Latitude obrigatória quando longitude é informada';
      }
      if ((formData.latitude || formData.longitude) && !formData.confirmLocation) {
        newErrors.confirmLocation = 'Confirme a localização exibida no mapa';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePreviousStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateStep(3)) return;

    setLoading(true);
    setGeneralError('');
    setSuccessMessage('');

    try {
      const registerData = {
        nomeUsuario: formData.username,
        senha: formData.password,
        cep: formData.cep.replace(/\D/g, ''), 
        logradouro: formData.logradouro,
        estado: formData.estado,
        cidade: formData.cidade,
        bairro: formData.bairro,
        numero: formData.numero,
        complemento: formData.complemento || '', 
        latitude: formData.latitude ? parseFloat(formData.latitude) : null,
        longitude: formData.longitude ? parseFloat(formData.longitude) : null
      };

      await authService.register(registerData);

      setSuccessMessage('Cadastro realizado com sucesso! Redirecionando para o login...');

      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (error) {
      const errorMessage = getErrorMessage(error);
      setGeneralError(errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <WaveBackground />

      {/* Toggles no canto superior direito */}
      <div className="toggles-container">
        <ThemeToggle />
        <ColorSchemeToggle />
      </div>

      <div className="register-container">
        <div className="register-card">
          {/* Header */}
          <div className="register-header">
            <h1 className="register-title">EcoColeta</h1>
            <p className="register-subtitle">Crie sua conta</p>

            {/* Progress Steps */}
            <div className="progress-steps">
              <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>
                <span className="step-number">1</span>
                <span className="step-label">Dados</span>
              </div>
              <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>
                <span className="step-number">2</span>
                <span className="step-label">Endereço</span>
              </div>
              <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
                <span className="step-number">3</span>
                <span className="step-label">Localização</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="register-form" onSubmit={handleSubmit}>
            {/* Step 1: Dados da Conta */}
            {currentStep === 1 && (
              <div className="form-step">
                <h2 className="step-title">Dados da Conta</h2>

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
                  placeholder="Mínimo 10 caracteres"
                  icon={<>🔒</>}
                />

                <Input
                  label="Confirmar senha"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  error={errors.confirmPassword}
                  required
                  placeholder="Digite a senha novamente"
                  icon={<>🔒</>}
                />

                <div className="form-actions">
                  <button type="button" className="btn btn-secondary" disabled>
                    Voltar
                  </button>
                  <button type="button" className="btn btn-primary" onClick={handleNextStep}>
                    Próximo
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Endereço */}
            {currentStep === 2 && (
              <div className="form-step">
                <h2 className="step-title">Endereço</h2>

                <div className="form-grid">
                  <div className="col-md-4">
                    <Input
                      label="CEP"
                      name="cep"
                      value={formData.cep}
                      onChange={handleInputChange}
                      error={errors.cep}
                      required
                      placeholder="00000-000"
                      maxLength={9}
                    />
                  </div>

                  <div className="col-md-8">
                    <Input
                      label="Logradouro"
                      name="logradouro"
                      value={formData.logradouro}
                      onChange={handleInputChange}
                      placeholder="Rua, Avenida..."
                      disabled={loading}
                    />
                  </div>

                  <div className="col-md-3">
                    <Input
                      label="Número"
                      name="numero"
                      value={formData.numero}
                      onChange={handleInputChange}
                      error={errors.numero}
                      required
                      placeholder="123"
                    />
                  </div>

                  <div className="col-md-9">
                    <Input
                      label="Complemento"
                      name="complemento"
                      value={formData.complemento}
                      onChange={handleInputChange}
                      placeholder="Apartamento, Bloco..."
                    />
                  </div>

                  <div className="col-md-6">
                    <Input
                      label="Bairro"
                      name="bairro"
                      value={formData.bairro}
                      onChange={handleInputChange}
                      disabled={loading}
                    />
                  </div>

                  <div className="col-md-6">
                    <Input
                      label="Cidade"
                      name="cidade"
                      value={formData.cidade}
                      onChange={handleInputChange}
                      disabled={loading}
                    />
                  </div>

                  <div className="col-md-12">
                    <Select
                      label="Estado"
                      name="estado"
                      value={formData.estado}
                      onChange={handleInputChange}
                      error={errors.estado}
                      options={estados}
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn btn-secondary" onClick={handlePreviousStep}>
                    Voltar
                  </button>
                  <button type="button" className="btn btn-primary" onClick={handleNextStep}>
                    Próximo
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: GeoLocalização */}
            {currentStep === 3 && (
              <div className="form-step">
                <h2 className="step-title">Localização Geográfica (Opcional)</h2>
                <p className="step-description">Você pode pular esta etapa e adicionar a localização posteriormente.</p>

                <div className="form-grid">
                  <div className="col-md-6">
                    <Input
                      label="Latitude (Opcional)"
                      name="latitude"
                      value={formData.latitude}
                      onChange={handleInputChange}
                      error={errors.latitude}
                      placeholder="-23.550520"
                      icon={<>📍</>}
                    />
                  </div>

                  <div className="col-md-6">
                    <Input
                      label="Longitude (Opcional)"
                      name="longitude"
                      value={formData.longitude}
                      onChange={handleInputChange}
                      error={errors.longitude}
                      placeholder="-46.633308"
                      icon={<>📍</>}
                    />
                  </div>
                </div>

                {/* Google Maps iframe */}
                {formData.latitude && formData.longitude && (
                  <div className="map-container">
                    <iframe
                      src={`https://maps.google.com/maps?q=${formData.latitude},${formData.longitude}&z=15&output=embed`}
                      width="100%"
                      height="300"
                      style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
                      allowFullScreen
                      loading="lazy"
                      title="Mapa de localização"
                    />
                  </div>
                )}

                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    name="confirmLocation"
                    checked={formData.confirmLocation}
                    onChange={(e) => setFormData(prev => ({ ...prev, confirmLocation: e.target.checked }))}
                  />
                  <span>Confirmo que a localização exibida no mapa corresponde ao endereço fornecido</span>
                </label>
                {errors.confirmLocation && (
                  <span className="error-message">{errors.confirmLocation}</span>
                )}

                <div className="form-actions">
                  <button type="button" className="btn btn-secondary" onClick={handlePreviousStep} disabled={loading}>
                    Voltar
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Cadastrando...' : 'Cadastrar'}
                  </button>
                </div>
              </div>
            )}
          </form>

          {/* Mensagem de sucesso */}
          {successMessage && (
            <p className="success-message-general">{successMessage}</p>
          )}

          {/* Mensagem de erro */}
          {generalError && (
            <p className="error-message-general">{generalError}</p>
          )}

          {/* Link para login */}
          <p className="login-link">
            Já tem conta? <Link to="/login">Faça login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};