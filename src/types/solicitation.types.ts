export const enum MaterialType {
  PLASTICO = 'PLASTICO',
  VIDRO = 'VIDRO',
  PAPEL = 'PAPEL',
  METAL = 'METAL'
}

export const enum MaterialState {
  RUIM = 'RUIM',
  BOM = 'BOM',
  OTIMO = 'OTIMO'
}

export const enum SolicitationStatus {
  AGUARDANDO = 'AGUARDANDO',
  COLETADO = 'COLETADO',
  FINALIZADA = 'FINALIZADA',
  CANCELADA = 'CANCELADA'
}

export interface ItemColeta {
  id: number;
  tipoMaterial: MaterialType;
  quantidadeEstimada: number;
  quantidadeValida?: number;
  qualidade: MaterialState;
}

export interface Usuario {
  id: number;
  nomeUsuario: string;
  perfil: string;
  cep: string;
  logradouro: string;
  cidade: string;
  estado: string;
  bairro: string;
  numero: string;
  complemento?: string;
  latitude?: number;
  longitude?: number;
}

export interface SolicitacaoColeta {
  id: number;
  status: SolicitationStatus;
  dataSolicitacao: string;
  dataAgenda: string;
  observacoes?: string;
  feedback?: string;
  itemColeta: ItemColeta[];
  usuarioResidencial?: Usuario;
}
