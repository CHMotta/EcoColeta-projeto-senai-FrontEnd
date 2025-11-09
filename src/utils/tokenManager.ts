/**
 * Gerenciamento de Token JWT no localStorage
 */

const TOKEN_KEY = 'ecocoleta_token';
const USER_KEY = 'ecocoleta_user';

export const tokenManager = {
  /**
   * Salva o token JWT no localStorage
   */
  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  },

  /**
   * Obtém o token JWT do localStorage
   */
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  /**
   * Remove o token JWT do localStorage
   */
  removeToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  },

  /**
   * Verifica se existe um token salvo
   */
  hasToken(): boolean {
    return this.getToken() !== null;
  },

  /**
   * Decodifica o payload do JWT (sem validação de assinatura)
   * Retorna o payload ou null se inválido
   */
  decodeToken(): any | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      // JWT tem 3 partes separadas por ponto: header.payload.signature
      const payloadBase64 = token.split('.')[1];
      const payloadJson = atob(payloadBase64);
      return JSON.parse(payloadJson);
    } catch (error) {
      console.error('Erro ao decodificar token:', error);
      return null;
    }
  },

  /**
   * Verifica se o token está expirado
   */
  isTokenExpired(): boolean {
    const payload = this.decodeToken();
    if (!payload || !payload.exp) return true;

    // exp está em segundos, Date.now() em milissegundos
    const expirationTime = payload.exp * 1000;
    return Date.now() >= expirationTime;
  },

  /**
   * Salva dados do usuário no localStorage
   */
  setUser(user: any): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  /**
   * Obtém dados do usuário do localStorage
   */
  getUser(): any | null {
    const userJson = localStorage.getItem(USER_KEY);
    if (!userJson) return null;

    try {
      return JSON.parse(userJson);
    } catch (error) {
      console.error('Erro ao parsear usuário:', error);
      return null;
    }
  },

  /**
   * Remove dados do usuário do localStorage
   */
  removeUser(): void {
    localStorage.removeItem(USER_KEY);
  },

  /**
   * Limpa todos os dados (token e usuário)
   */
  clear(): void {
    this.removeToken();
    this.removeUser();
  }
};
