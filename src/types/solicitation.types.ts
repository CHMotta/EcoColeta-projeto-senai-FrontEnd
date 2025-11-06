export enum MaterialType {
  PLASTICO = 'PLASTICO',
  VIDRO = 'VIDRO',
  PAPEL = 'PAPEL',
  METAL = 'METAL'
}

export enum MaterialState {
  RUIM = 'RUIM',
  BOM = 'BOM',
  OTIMO = 'OTIMO'
}

export enum SolicitationStatus {
  AGUARDANDO = 'AGUARDANDO',
  COLETADA = 'COLETADA',
  FINALIZADA = 'FINALIZADA',
  CANCELADA = 'CANCELADA'
}

export interface ItemColeta {
  id: number;
  tipo: MaterialType;
  quantidadeEstimada: number;
  quantidadeValidada?: number;
  estado: MaterialState;
}

export interface SolicitacaoColeta {
  id: number;
  status: SolicitationStatus;
  dataSolicitacao: string;
  dataAgendada: string;
  observacoes?: string;
  feedback?: string;
  itens: ItemColeta[];
  usuario?: {
    id: number;
    nomeUsuario: string;
    endereco?: {
      logradouro: string;
      numero: string;
      bairro: string;
      cidade: string;
      estado: string;
    };
  };
}
