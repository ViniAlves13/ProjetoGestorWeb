# Projeto GestorWeb PMPA

Sistema de gestão inspirado no layout da Polícia Militar do Pará, desenvolvido com React (Vite) no frontend e Node.js + MongoDB no backend.

## 🚀 Como Rodar o Projeto em uma Nova Máquina

Siga este passo a passo para configurar o ambiente do zero no computador do seu trabalho:

### 1. Pré-requisitos
- Ter o **Node.js** instalado (versão 18+ recomendada).
- Ter o **MongoDB** instalado e rodando localmente (porta padrão `27017`).
- Ter o **Git** instalado.

### 2. Clonar e Instalar Dependências
Abra o terminal e rode:
```bash
# Clone o repositório
git clone https://github.com/ViniAlves13/ProjetoGestorWeb.git
cd ProjetoGestorWeb

# Instale os pacotes do Backend
cd backend
npm install

# Instale os pacotes do Frontend
cd ../frontend
npm install
```

### 3. Popular o Banco de Dados (Seed)
Como o banco de dados da sua nova máquina estará vazio, você precisa criar os usuários padrão. Em um terminal, dentro da pasta do `backend`, rode:
```bash
node src/seed/seedUsers.js
```
*Isto irá dropar e recriar o banco `gestorweb` com as contas pré-configuradas.*

### 4. Iniciar os Servidores
Você precisará rodar os dois servidores ao mesmo tempo em abas/terminais separados.

**No terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**No terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```
O sistema abrirá normalmente em `http://localhost:5173`.

---

## 🔑 Credenciais de Acesso (Contas Padrão)

Use esses dados na tela de Login dependendo do nível de permissão que você deseja testar.

| Nível de Acesso | CPF | Senha |
| :--- | :--- | :--- |
| **Superuser** (Acesso Total) | `55294880210` | `123456` |
| **Admin** (Acesso Intermediário) | `45268973102` | `admin123` |
| **User** (Acesso Restrito - Somente visualização) | `89034567812` | `user123` |
