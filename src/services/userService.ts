import api from './api';
import type { UserResponse } from '../types/api.types';

export interface UpdateProfileRequest {
  cep: string;
  logradouro: string;
  estado: string;
  cidade: string;
  bairro: string;
  numero: string;
  complemento: string;
  latitude?: number | null;
  longitude?: number | null;
  senha?: string;
}

export const userService = {
  /**
   * Obtém dados do perfil do usuário autenticado
   * @returns Dados do perfil do usuário
   */
  async getProfile(): Promise<UserResponse> {
    const response = await api.get<UserResponse>('/usuarios/perfil');
    return response.data;
  },

  /**
   * Atualiza dados do perfil do usuário autenticado
   * @param profileData Dados para atualização
   * @returns Dados atualizados do perfil
   */
  async updateProfile(profileData: UpdateProfileRequest): Promise<UserResponse> {
    const response = await api.put<UserResponse>('/usuarios/perfil', profileData);
    return response.data;
  }
};
