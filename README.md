# 🌱 EcoColeta - Frontend

Sistema web de gerenciamento de coleta seletiva sustentável, conectando moradores residenciais com coletores especializados.

## 📋 Sobre o Projeto

O **EcoColeta** é uma plataforma que facilita o processo de coleta seletiva, permitindo que moradores solicitem coletas de materiais recicláveis e coletores gerenciem essas solicitações de forma eficiente. O sistema promove a sustentabilidade através da tecnologia, tornando a reciclagem mais acessível e organizada.

## 🚀 Tecnologias Utilizadas

- **React 19** - Biblioteca para construção de interfaces
- **TypeScript** - Tipagem estática para JavaScript
- **Vite** - Build tool e dev server ultra-rápido
- **React Router DOM** - Navegação entre páginas
- **Axios** - Cliente HTTP para requisições à API
- **Lucide React** - Biblioteca de ícones moderna
- **CSS Modules** - Estilização com CSS modular

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**
- **Backend EcoColeta** rodando na porta 8080

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/FuturoDEV-Joinville-V3/M3P-FrontEnd-Squad1.git
cd ecocoleta-frontend
```

2. Instale as dependências:
```bash
npm install
```

## ▶️ Como Executar

### Modo Desenvolvimento

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

### Preview do Build

```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
ecocoleta-frontend/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── atoms/          # Componentes básicos (Input, Button, etc)
│   │   ├── molecules/      # Componentes compostos (Cards, Modals)
│   │   └── organisms/      # Componentes complexos (Sidebar, Header)
│   ├── contexts/           # Contextos React (Auth, Toast)
│   ├── pages/              # Páginas da aplicação
│   │   ├── Auth/          # Login e Cadastro
│   │   ├── Collector/     # Páginas do Coletor
│   │   ├── Residential/   # Páginas do Morador
│   │   └── Dashboard/     # Dashboard geral
│   ├── routes/            # Configuração de rotas
│   ├── services/          # Serviços de API (axios)
│   ├── types/             # Definições de tipos TypeScript
│   ├── utils/             # Funções utilitárias
│   └── styles/            # Estilos globais e temas
├── public/                # Arquivos estáticos
└── vite.config.ts        # Configuração do Vite
```

## ✨ Funcionalidades

### Para Moradores (Perfil Residencial)
- ✅ Cadastro e autenticação
- ✅ Gerenciamento de perfil
- ✅ Criar solicitações de coleta
- ✅ Visualizar histórico de solicitações
- ✅ Editar/cancelar solicitações pendentes
- ✅ Dashboard com estatísticas

### Para Coletores
- ✅ Autenticação e gerenciamento de perfil
- ✅ Visualizar solicitações disponíveis
- ✅ Aceitar solicitações
- ✅ Fornecer feedback após coleta
- ✅ Finalizar coletas
- ✅ Dashboard com estatísticas

### Recursos Gerais
- 🎨 Temas claro/escuro
- 🎨 Esquemas de cores personalizáveis (Cyan/Purple)
- 📱 Design responsivo
- 🔐 Autenticação JWT
- 🔔 Notificações toast
- 🗺️ Integração com Google Maps
- 📍 Busca automática de endereço por CEP

## 🔐 Autenticação

O sistema utiliza **JWT (JSON Web Tokens)** para autenticação:
- Token armazenado em `localStorage`
- Interceptor Axios adiciona token automaticamente
- Redirecionamento automático ao expirar
- Suporte a dois perfis: RESIDENCIAL e COLETOR

## 🌐 API

O frontend se comunica com o backend através da API REST:

**Base URL:** `http://localhost:8080/api`

Principais endpoints:
- `POST /login` - Autenticação
- `POST /usuarios` - Cadastro
- `GET /usuarios/perfil` - Dados do perfil
- `PUT /usuarios/perfil` - Atualizar perfil
- `GET /coletas` - Listar coletas
- `POST /coletas` - Criar solicitação
- `PATCH /coletas/{id}/coletar` - Aceitar coleta
- `PATCH /coletas/{id}/finalizar` - Finalizar coleta

## 🎨 Temas e Estilos

O projeto suporta:
- **Modo Claro/Escuro**
- **Esquema de Cores**: Cyan (padrão) ou Purple
- **CSS Variables** para fácil customização
- **Design System** com componentes atômicos

## 🧪 Scripts Disponíveis

```bash
npm run dev        # Inicia servidor de desenvolvimento
npm run build      # Gera build de produção
npm run preview    # Preview do build
npm run lint       # Executa linter ESLint
```



## 👥 Autores

- **Daniele Tavares Lobo** - [@danitavareslobo](https://github.com/danitavareslobo)
- **Osiel Fernandes** - [@osi-83](https://github.com/osi-83)
- **Carlos Henrique Motta** - [@CHMotta](https://github.com/CHMotta)

## 📝 Licença

Este projeto foi desenvolvido como parte do programa **Joinville Mais Tec**.

---

⭐ Se este projeto te ajudou, considere dar uma estrela!

🌱 Juntos por um futuro mais sustentável!
