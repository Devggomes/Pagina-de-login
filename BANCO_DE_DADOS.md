# 💾 Guia: Configurar Banco de Dados para o Login

Este guia explica como configurar o **Node.js + Express + SQLite** para guardar os cadastros de usuários.

## 📋 O que você vai aprender

- Como instalar as dependências
- Como rodar o servidor backend
- Como o banco de dados funciona
- Como os dados são salvos e recuperados
- Como testar a integração

---

## 🔧 Pré-requisitos

### 1. Instalar Node.js
Se ainda não tiver instalado, baixe em: https://nodejs.org/

**Verificar instalação:**
```bash
node --version
npm --version
```

### 2. Estrutura de pasta
```
login_user/
├── index.html          # Frontend (interface login/cadastro)
├── styles.css          # Estilos
├── script.js           # JavaScript (agora com integração com API)
├── server.js           # Backend (novo!)
├── package.json        # Dependências (novo!)
└── usuarios.db         # Banco de dados (será criado automaticamente)
```

---

## 🚀 Instalação e Configuração

### Passo 1: Abrir Terminal na Pasta do Projeto

**Windows (PowerShell):**
```bash
cd "c:\Users\jardeson.jsg\Downloads\Nova pasta\arquivoteste\login_user"
```

**macOS/Linux:**
```bash
cd ~/path/to/login_user
```

### Passo 2: Instalar as Dependências

```bash
npm install
```

Isso vai instalar:
- **express**: Framework web
- **sqlite3**: Banco de dados
- **bcrypt**: Criptografia de senhas
- **cors**: Permitir requisições do frontend
- **nodemon**: Reiniciar servidor automaticamente (dev)

**Saída esperada:**
```
added 234 packages in 45s
```

### Passo 3: Iniciar o Servidor

```bash
npm start
```

**Saída esperada:**
```
╔════════════════════════════════════════╗
║  🚀 Servidor de Login Rodando          ║
║  http://localhost:3000                 ║
╚════════════════════════════════════════╝

Endpoints disponíveis:
  POST   /api/cadastro         - Criar novo usuário
  POST   /api/login            - Fazer login
  GET    /api/usuarios         - Listar usuários
  GET    /api/logs             - Ver logs de acesso
```

✅ **Servidor rodando com sucesso!**

---

## 🌐 Testar a Integração

### 1. Abrir a Interface (em nova aba)
```
file:///c:/Users/jardeson.jsg/Downloads/Nova%20pasta/arquivoteste/login_user/index.html
```

### 2. Cadastrar um Novo Usuário
- Clique em "Cadastre-se"
- Preencha os dados:
  - Nome: João Silva
  - Email: joao@example.com
  - Senha: senha123
- Clique em "Cadastrar"

✅ **Mensagem de sucesso?** Usuário foi salvo no banco!

### 3. Fazer Login
- Volte para a tela de login
- Use o email ou nome que acabou de cadastrar
- Digite a senha

✅ **Login bem-sucedido?** Dados foram validados no banco!

---

## 🗄️ Entender o Banco de Dados

### Banco SQLite

Um arquivo `usuarios.db` será criado automaticamente. Ele contém:

#### Tabela 1: `usuarios`
```
┌─────┬──────────┬──────────────────┬─────────────────────────┬──────────────────┐
│ id  │ nome     │ email            │ senha (criptografada)   │ data_criacao     │
├─────┼──────────┼──────────────────┼─────────────────────────┼──────────────────┤
│ 1   │ João     │ joao@example.com │ $2b$10$encrypted...     │ 2026-04-10 10:30 │
│ 2   │ Maria    │ maria@example.com│ $2b$10$encrypted...     │ 2026-04-10 11:45 │
└─────┴──────────┴──────────────────┴─────────────────────────┴──────────────────┘
```

#### Tabela 2: `logs_acesso`
```
┌────┬──────────┬─────────────┬──────────────────────┐
│ id │ usuario_ │ tipo_evento │ data_evento          │
│    │ id       │             │                      │
├────┼──────────┼─────────────┼──────────────────────┤
│ 1  │ 1        │ cadastro    │ 2026-04-10 10:30:15 │
│ 2  │ 1        │ login       │ 2026-04-10 10:35:20 │
│ 3  │ 2        │ cadastro    │ 2026-04-10 11:45:00 │
│ 4  │ 2        │ login       │ 2026-04-10 11:50:30 │
└────┴──────────┴─────────────┴──────────────────────┘
```

---

## 🔌 Endpoints da API

### 1. Cadastro (`POST /api/cadastro`)

**Requisição:**
```bash
curl -X POST http://localhost:3000/api/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@example.com",
    "senha": "senha123"
  }'
```

**Resposta (sucesso):**
```json
{
  "sucesso": true,
  "mensagem": "Cadastro realizado com sucesso!",
  "usuario": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@example.com"
  }
}
```

**Resposta (erro):**
```json
{
  "sucesso": false,
  "mensagem": "Email já cadastrado"
}
```

---

### 2. Login (`POST /api/login`)

**Requisição:**
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "joao@example.com",
    "senha": "senha123"
  }'
```

**Resposta (sucesso):**
```json
{
  "sucesso": true,
  "mensagem": "Login realizado com sucesso!",
  "usuario": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@example.com"
  }
}
```

**Resposta (erro):**
```json
{
  "sucesso": false,
  "mensagem": "Senha incorreta"
}
```

---

### 3. Listar Usuários (`GET /api/usuarios`)

**Requisição:**
```bash
curl http://localhost:3000/api/usuarios
```

**Resposta:**
```json
{
  "sucesso": true,
  "total": 2,
  "usuarios": [
    {
      "id": 1,
      "nome": "João Silva",
      "email": "joao@example.com",
      "data_criacao": "2026-04-10 10:30:15"
    },
    {
      "id": 2,
      "nome": "Maria Santos",
      "email": "maria@example.com",
      "data_criacao": "2026-04-10 11:45:00"
    }
  ]
}
```

---

### 4. Ver Logs (`GET /api/logs`)

**Requisição:**
```bash
curl http://localhost:3000/api/logs
```

**Resposta:**
```json
{
  "sucesso": true,
  "total": 4,
  "logs": [
    {
      "id": 4,
      "nome": "Maria Santos",
      "email": "maria@example.com",
      "tipo_evento": "login",
      "data_evento": "2026-04-10 11:50:30"
    },
    {
      "id": 3,
      "nome": "Maria Santos",
      "email": "maria@example.com",
      "tipo_evento": "cadastro",
      "data_evento": "2026-04-10 11:45:00"
    }
  ]
}
```

---

## 🔐 Segurança

### Senhas Criptografadas
- Usamos **bcrypt** para criptografar senhas
- Nunca armazenamos senhas em texto plano
- Cada senha tem um "salt" único

### Exemplo:
```
Senha digitada: "senha123"
Armazenada no BD: $2b$10$8uBj9R2OkgdLq.K3n7M4u.encrypted...
```

### Validações
- Email deve ser único
- Senha mínimo 6 caracteres
- Verificação no servidor (não apenas no frontend)

---

## 🛠️ Troubleshooting

### ❌ Erro: "npm not found"
**Solução:** Instale Node.js em https://nodejs.org/

### ❌ Erro: "EADDRINUSE: address already in use :::3000"
A porta 3000 já está em uso. 

**Solução 1:** Feche outros programas que usam a porta
**Solução 2:** Mude a porta no `server.js`:
```javascript
const PORT = 3001; // Trocar 3000 para 3001
```

### ❌ Erro: "Cannot find module 'express'"
**Solução:** Rode novamente:
```bash
npm install
```

### ❌ Login/cadastro não funciona
**Solução 1:** Verifique se o servidor está rodando (`npm start`)
**Solução 2:** Abra o console do navegador (F12) e verifique erros
**Solução 3:** Verifique a URL da API em `script.js`:
```javascript
const API_URL = 'http://localhost:3000/api';
```

### ❌ Dados não salvam
**Solução:** Verifique permissões da pasta (deve ter permissão de escrever arquivos)

---

## 📊 Visualizar o Banco de Dados

### Opção 1: DB Browser (GUI)
Baixe em: https://sqlitebrowser.org/

1. Abra o programa
2. Abra o arquivo `usuarios.db`
3. Explore as tabelas
4. Veja os dados em tempo real

### Opção 2: Terminal
```bash
# Abrir SQLite interativo
sqlite3 usuarios.db

# Ver todas as tabelas
.tables

# Ver estrutura da tabela
.schema usuarios

# Ver dados
SELECT * FROM usuarios;
SELECT * FROM logs_acesso;

# Sair
.exit
```

---

## 🚀 Próximos Passos

### Melhorias Futuras
1. **JWT (JSON Web Tokens)** - Autenticação mais segura
2. **Recuperação de senha** - Email para trocar senha
3. **Editar perfil** - Atualizar dados do usuário
4. **Deletar conta** - Remover dados
5. **Autenticação por OAuth** - Login com Google/GitHub
6. **Limite de tentativas** - Proteção contra força bruta

### Adicionar Novos Campos
Exemplo: adicionar "telefone" e "data_nascimento"

**1. Modificar `server.js` (criar tabela):**
```javascript
CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha TEXT NOT NULL,
    telefone TEXT,
    data_nascimento DATE,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

**2. Modificar `index.html` (adicionar inputs):**
```html
<input type="tel" id="telefone" name="telefone" placeholder="(11) 99999-9999">
<input type="date" id="dataNascimento" name="dataNascimento">
```

**3. Modificar `script.js` (validação):**
```javascript
const telefone = document.getElementById('telefone').value;
const dataNascimento = document.getElementById('dataNascimento').value;

// Adicionar campo na requisição
body: JSON.stringify({ nome, email, senha, telefone, dataNascimento })
```

---

## 🎓 Aprenda Mais

- [Express.js](https://expressjs.com/)
- [SQLite](https://www.sqlite.org/)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js)
- [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## ❓ Dúvidas?

Se tiver dúvidas, revise:
1. O arquivo `README.md` (guia geral)
2. Os comentários no `server.js` (backend)
3. Os comentários no `script.js` (frontend)
4. O console do navegador (F12)

**Sucesso! 🎉**
