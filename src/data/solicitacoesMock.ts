export interface MaterialItem {
  tipo: "Plástico" | "Vidro" | "Papel" | "Metal";
  quantidadeKg: number;
  estado?: "Ruim" | "Bom" | "Ótimo";
}

export interface Solicitacoes {
  id: string;
  numero: string;
  usuarioNome?: string;
  usuarioId?: string;
  dataAgendada: string;
  dataColeta?: string;
  status: "AGUARDANDO" | "COLETADO" | "CANCELADA" | "FINALIZADA";
  materiais: MaterialItem[];
  observacao?: string;
  feedback?: { coletorNome: string; data: string; nota: number; observacoes: string };
}

export const solicitacoesMock: Solicitacoes[] = [
  {
    id: "s1",
    numero: "#10001",
    usuarioNome: "Carlos",
    dataAgendada: new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString().slice(0, 10),
    status: "AGUARDANDO",
    materiais: [
      { tipo: "Plástico", quantidadeKg: 5, estado: "Bom" },
      { tipo: "Vidro", quantidadeKg: 2, estado: "Ruim" },
    ],
  },
  {
    id: "s2",
    numero: "#10002",
    usuarioNome: "Mariana",
    dataAgendada: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString().slice(0, 10),
    dataColeta: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString().slice(0, 10),
    status: "COLETADO",
    materiais: [{ tipo: "Papel", quantidadeKg: 12, estado: "Ótimo" }],
    feedback: {
      coletorNome: "Coletor A",
      data: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString().slice(0,10),
      nota: 5,
      observacoes: "Tudo certo."
    }
  },
  {
    id: "s3",
    numero: "#10003",
    usuarioNome: "João",
    dataAgendada: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString().slice(0, 10),
    dataColeta: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString().slice(0, 10),
    status: "FINALIZADA",
    materiais: [{ tipo: "Metal", quantidadeKg: 3, estado: "Bom" }]
  },
  {
    id: "s4",
    numero: "#10004",
    usuarioNome: "Lucas",
    dataAgendada: new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString().slice(0,10),
    status: "AGUARDANDO",
    materiais: [{ tipo: "Plástico", quantidadeKg: 10, estado: "Bom" }]
  }
];