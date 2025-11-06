export enum UserProfile {
  RESIDENCIAL = 'RESIDENCIAL',
  COLETOR = 'COLETOR'
}

export interface User {
  id: number;
  nomeUsuario: string;
  perfil: UserProfile;
}
