/**
 * Configuração base do Axios para comunicação com o backend
 */

import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { tokenManager } from '../utils/tokenManager';
import type { ApiError } from '../types/api.types';

// Base URL do backend
const BASE_URL = 'http://localhost:8080/api';

// Criar instância do Axios
const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 segundos
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Interceptor de Request
 * Adiciona o token JWT no header Authorization de todas as requisições
 */
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = tokenManager.getToken();

    // Se existe token, adiciona no header
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Interceptor de Response
 * Trata erros globalmente
 */
api.interceptors.response.use(
  (response) => {
    // Resposta bem-sucedida, retorna os dados
    return response;
  },
  (error: AxiosError<ApiError>) => {
    // Trata erros de resposta

    // Erro 401 - Não autorizado (token inválido ou expirado)
    if (error.response?.status === 401) {
      console.error('Token inválido ou expirado. Redirecionando para login...');

      // Limpa dados de autenticação
      tokenManager.clear();

      // Redireciona para login (apenas se não estiver já na página de login)
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    // Erro 403 - Proibido (sem permissão)
    if (error.response?.status === 403) {
      console.error('Acesso negado. Você não tem permissão para esta ação.');
    }

    // Erro 404 - Não encontrado
    if (error.response?.status === 404) {
      console.error('Recurso não encontrado.');
    }

    // Erro 500 - Erro do servidor
    if (error.response?.status === 500) {
      console.error('Erro interno do servidor. Tente novamente mais tarde.');
    }

    // Erro de rede (backend offline)
    if (!error.response) {
      console.error('Erro de rede. Verifique sua conexão ou se o backend está rodando.');
    }

    // Rejeita a promise com o erro
    return Promise.reject(error);
  }
);

/**
 * Função auxiliar para extrair mensagem de erro
 */
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiError>;

    // Mensagem customizada do backend
    if (axiosError.response?.data?.message) {
      return axiosError.response.data.message;
    }

    // Mensagens padrão por status
    switch (axiosError.response?.status) {
      case 400:
        return 'Dados inválidos. Verifique os campos e tente novamente.';
      case 401:
        return 'Usuário ou senha inválidos.';
      case 403:
        return 'Você não tem permissão para esta ação.';
      case 404:
        return 'Recurso não encontrado.';
      case 500:
        return 'Erro no servidor. Tente novamente mais tarde.';
      default:
        return axiosError.message || 'Erro desconhecido.';
    }
  }

  // Erro genérico
  return 'Ocorreu um erro inesperado.';
};

export default api;
