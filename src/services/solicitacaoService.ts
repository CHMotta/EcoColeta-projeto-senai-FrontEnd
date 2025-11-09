/**
 * Service para gerenciamento de solicitações de coleta
 */

import api from './api';
import type { SolicitacaoColeta } from '../types/solicitation.types';

export const solicitacaoService = {
  /**
   * Busca todas as solicitações do usuário residencial logado
   * Endpoint: GET /api/coletas/minhas
   */
  async getMinhasSolicitacoes(): Promise<SolicitacaoColeta[]> {
    const response = await api.get<SolicitacaoColeta[]>('/coletas/minhas');
    return response.data;
  },

  /**
   * Busca todas as solicitações (para coletor)
   * O coletor vê todas as solicitações e usa filtros na tela
   * Endpoint: GET /api/coletas
   */
  async getSolicitacoesAguardando(): Promise<SolicitacaoColeta[]> {
    const response = await api.get<SolicitacaoColeta[]>('/coletas');
    return response.data;
  },

  /**
   * Cria uma nova solicitação de coleta
   * Endpoint: POST /api/coletas
   */
  async criar(dados: Partial<SolicitacaoColeta>): Promise<SolicitacaoColeta> {
    const response = await api.post<SolicitacaoColeta>('/coletas', dados);
    return response.data;
  },

  /**
   * Atualiza uma solicitação de coleta
   * Endpoint: PUT /api/coletas/{id}
   */
  async atualizar(id: number, dados: Partial<SolicitacaoColeta>): Promise<SolicitacaoColeta> {
    const response = await api.put<SolicitacaoColeta>(`/coletas/${id}`, dados);
    return response.data;
  },

  /**
   * Marca uma solicitação como coletada (coletor)
   * Endpoint: PATCH /api/coletas/{id}/coletar
   */
  async coletar(id: number): Promise<SolicitacaoColeta> {
    const response = await api.patch<SolicitacaoColeta>(`/coletas/${id}/coletar`);
    return response.data;
  },

  /**
   * Cancela uma solicitação
   * Endpoint: PATCH /api/coletas/{id}/cancelar
   */
  async cancelar(id: number): Promise<SolicitacaoColeta> {
    const response = await api.patch<SolicitacaoColeta>(`/coletas/${id}/cancelar`);
    return response.data;
  },

  /**
   * Finaliza uma solicitação
   * Endpoint: PATCH /api/coletas/{id}/finalizar
   */
  async finalizar(id: number): Promise<SolicitacaoColeta> {
    const response = await api.patch<SolicitacaoColeta>(`/coletas/${id}/finalizar`);
    return response.data;
  },

  /**
   * Adiciona feedback a uma solicitação
   * Endpoint: PATCH /api/coletas/{id}/feedback
   */
  async adicionarFeedback(id: number, feedback: string): Promise<SolicitacaoColeta> {
    const response = await api.patch<SolicitacaoColeta>(`/coletas/${id}/feedback`, { feedback });
    return response.data;
  },
};
