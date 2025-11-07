import api from './api';
import { tokenManager } from '../utils/tokenManager';
import type { LoginRequest, LoginResponse, RegisterRequest, UserResponse } from '../types/api.types';

export const authService = {
  /**
   * Realiza login do usuário
   * @param username Nome de usuário
   * @param password Senha
   * @returns Token JWT e dados do usuário
   */
  async login(username: string, password: string): Promise<LoginResponse> {
    const requestData: LoginRequest = {
      nomeUsuario: username,
      senha: password
    };

    const response = await api.post<LoginResponse>('/login', requestData);

    tokenManager.setToken(response.data.token);

    const payload = tokenManager.decodeToken();
    if (payload) {
      const userData = {
        id: payload.id,
        nomeUsuario: payload.sub, 
        nome: payload.nome,
        perfil: payload.perfil
      };
      tokenManager.setUser(userData);
    }

    return response.data;
  },

  logout(): void {
    tokenManager.clear();
  },

  /**
   * Registra novo usuário
   * @param userData Dados do usuário para registro
   * @returns Dados do usuário criado
   */
  async register(userData: RegisterRequest): Promise<UserResponse> {
    const response = await api.post<UserResponse>('/usuarios', userData);
    return response.data;
  },

  /**
   * Verifica se o usuário está autenticado
   * @returns true se existe token válido
   */
  isAuthenticated(): boolean {
    const hasToken = tokenManager.hasToken();
    if (!hasToken) return false;

    const isExpired = tokenManager.isTokenExpired();
    if (isExpired) {
      tokenManager.clear();
      return false;
    }

    return true;
  },

  /**
   * Obtém dados do usuário logado
   * @returns Dados do usuário ou null
   */
  getCurrentUser(): any | null {
    return tokenManager.getUser();
  }
};
