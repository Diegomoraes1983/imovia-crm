# Imovia CRM — Guia de Deploy no Railway
# Versão multi-usuário com servidor compartilhado

## O que está incluso neste projeto

```
imovia-server/
├── server.js              ← Servidor principal (Express)
├── package.json           ← Dependências Node.js
├── railway.json           ← Configuração de deploy automático
├── .env.example           ← Variáveis de ambiente (copiar para .env)
├── .gitignore
├── db/
│   └── database.js        ← Schema SQLite + seed inicial
├── middleware/
│   └── auth.js            ← Autenticação JWT
├── routes/
│   ├── auth.js            ← Login, usuários, perfil
│   └── api.js             ← CRUD completo de todas as entidades
└── public/
    ├── index.html         ← Interface do CRM (frontend)
    ├── api-client.js      ← Camada de comunicação com a API
    ├── login.js           ← Tela de login + gestão de usuários
    └── app.js             ← Lógica principal do CRM
```

---

## PASSO 1 — Instalar localmente para testar

### Requisitos
- Node.js 18+ (baixar em https://nodejs.org)
- Git (baixar em https://git-scm.com)

### Instalação

```bash
# 1. Entrar na pasta do projeto
cd imovia-server

# 2. Instalar dependências
npm install

# 3. Criar o arquivo .env
cp .env.example .env

# 4. Editar o .env e trocar o JWT_SECRET por algo seguro
# (qualquer texto longo e aleatório serve)

# 5. Iniciar o servidor
npm start

# Acesse: http://localhost:3000
# Login padrão: admin@imovia.com / admin123
```

---

## PASSO 2 — Deploy no Railway (gratuito para começar)

### 2.1 Criar conta no Railway
1. Acesse https://railway.app
2. Clique em **"Start a New Project"**
3. Faça login com GitHub (recomendado) ou e-mail

### 2.2 Criar repositório no GitHub
```bash
# Na pasta imovia-server:
git init
git add .
git commit -m "Imovia CRM v4 — deploy inicial"

# Criar repositório no github.com (botão New repository)
# Depois:
git remote add origin https://github.com/SEU_USUARIO/imovia-crm.git
git push -u origin main
```

### 2.3 Conectar ao Railway
1. No Railway, clique em **"New Project" → "Deploy from GitHub repo"**
2. Selecione o repositório `imovia-crm`
3. Railway detecta automaticamente o Node.js e inicia o deploy

### 2.4 Configurar variáveis de ambiente no Railway
No painel do projeto Railway:
1. Clique na aba **"Variables"**
2. Adicione as seguintes variáveis:

| Variável | Valor |
|---|---|
| `JWT_SECRET` | `um_texto_longo_e_aleatorio_aqui_2024xyz` |
| `NODE_ENV` | `production` |
| `DB_PATH` | `/app/data/imovia.db` |

> ⚠️ O Railway cria o `PORT` automaticamente — não precisa adicionar.

### 2.5 Configurar volume persistente (IMPORTANTE para o banco)
1. No painel do projeto, vá em **"Settings" → "Volumes"**
2. Clique em **"New Volume"**
3. Mount Path: `/app/data`
4. Isso garante que o banco SQLite não seja apagado nos deploys

### 2.6 Verificar deploy
Após alguns minutos:
1. Clique em **"Deployments"** para ver o status
2. Clique no link gerado (ex: `https://imovia-crm-production.up.railway.app`)
3. Deve aparecer a tela de login do CRM!

---

## PASSO 3 — Primeiro acesso e configuração

### Login inicial (administrador)
- **E-mail:** `admin@imovia.com`
- **Senha:** `admin123`

⚠️ **IMPORTANTE:** Troque a senha imediatamente após o primeiro login!
1. Clique no seu nome no canto inferior esquerdo do CRM
2. Vá em "Meu perfil"
3. Digite a senha atual e a nova senha

### Criar os corretores
1. Clique no seu nome → **"Gerenciar usuários"**
2. Preencha nome, e-mail, senha e perfil para cada corretor
3. Os perfis disponíveis são:
   - **Admin**: acesso total + gerenciamento de usuários
   - **Corretor**: acesso a imóveis, clientes, leads, tarefas
   - **Financeiro**: acesso ao módulo financeiro e relatórios

### Compartilhar o link
Envie o link do Railway para cada corretor.
Eles acessam pelo navegador — sem instalar nada!

---

## PASSO 4 — Manutenção

### Atualizar o sistema
```bash
# Fazer alterações nos arquivos
git add .
git commit -m "Descrição da atualização"
git push origin main
# Railway detecta o push e faz deploy automático em ~2 minutos
```

### Backup do banco de dados
No CRM, vá em **Configurações → Backup → Exportar backup**.
O backup JSON contém todos os dados e pode ser guardado em qualquer lugar.

### Ver logs do servidor
No painel Railway → aba **"Deployments"** → clique no deploy ativo → **"View Logs"**

---

## Custos estimados

| Plano Railway | Recursos | Custo |
|---|---|---|
| Hobby (gratuito) | 500h/mês, 512MB RAM | **R$ 0** (começo) |
| Pro | Sem limite de horas, 8GB RAM | ~US$ 20/mês (~R$ 100) |

Para 3 corretores com uso moderado, o **plano gratuito** é suficiente para começar.
Quando o uso crescer, o upgrade é feito com um clique.

---

## Solução de problemas comuns

**Erro "Cannot find module 'better-sqlite3'"**
→ Execute `npm install` novamente

**Banco de dados apagado após redeploy**
→ Você esqueceu de criar o Volume no Railway (ver Passo 2.5)

**Tela de login em branco**
→ Verifique os logs do servidor no Railway para ver o erro específico

**JWT_SECRET não configurado**
→ Adicione a variável no Railway (ver Passo 2.4)

**Corretores não conseguem fazer login**
→ Verifique se o usuário foi criado e está ativo (admin → Gerenciar usuários)

---

## Segurança em produção

- [ ] Trocar a senha do admin@imovia.com
- [ ] Configurar um JWT_SECRET forte (mínimo 32 caracteres aleatórios)
- [ ] Usar HTTPS (Railway fornece automaticamente)
- [ ] Fazer backup semanal pelo módulo de configurações do CRM
- [ ] Não compartilhar o link publicamente — apenas com os corretores
