# 🚀 COMECE AQUI - Guia Rápido

## ⚡ Em 3 Passos

### 1️⃣ Abrir Terminal
```bash
cd "c:\Users\jardeson.jsg\Downloads\Nova pasta\arquivoteste\login_user"
```

### 2️⃣ Instalar Dependências
```bash
npm install
```

### 3️⃣ Iniciar Servidor
```bash
npm start
```

✅ **Pronto!** Servidor rodando em `http://localhost:3000`

---

## 🌐 Acessar a Interface

Abra o navegador e acesse:
```
file:///c:/Users/jardeson.jsg/Downloads/Nova%20pasta/arquivoteste/login_user/index.html
```

Ou clique em [index.html](./index.html) se estiver visualizando este arquivo no VS Code.

---

## 📚 Documentação

- **[README.md](./README.md)** - Visão geral do projeto
- **[BANCO_DE_DADOS.md](./BANCO_DE_DADOS.md)** - Como funciona o banco de dados
- **[API_TESTES.md](./API_TESTES.md)** - Exemplos de testes da API

---

## 🎯 Próximas Ações

### Testar Login/Cadastro
1. Clique em "Cadastre-se"
2. Preencha os dados:
   - Nome: Pedro Silva
   - Email: pedro@example.com
   - Senha: senha123
3. Clique em "Cadastrar"
4. Volte e faça login com os mesmos dados

### Ver Dados Salvos
Em outro terminal, execute:
```bash
node utils.js usuarios
```

Você vai ver todos os usuários cadastrados em formato de tabela!

### Ver Logs
```bash
node utils.js logs
```

---

## 🔧 Arquivo de Configuração

Estrutura completa do projeto:

```
login_user/
├── 📄 index.html              Página do login/cadastro
├── 🎨 styles.css              Estilos CSS
├── ⚙️ script.js               Lógica JavaScript (frontend)
├── 🖥️ server.js               Servidor Node.js (backend)
├── 📦 package.json            Dependências do Node.js
├── 🛠️ utils.js                Utilitários para gerenciar BD
├── 💾 usuarios.db             Banco de dados (criado automaticamente)
└── 📚 Documentação:
    ├── README.md              Guia completo
    ├── BANCO_DE_DADOS.md      Como usar o banco
    ├── API_TESTES.md          Exemplos de testes
    └── INICIO_RAPIDO.md       Este arquivo
```

---

## 🔐 Dados de Teste

Depois de criar um usuário, você pode fazer login com:

**Email:** (o que você cadastrou)  
**Senha:** (a que você escolheu, mínimo 6 caracteres)

Ou criar um automaticamente:
```bash
node utils.js criar
```

---

## 🐛 Problemas?

| Problema | Solução |
|----------|---------|
| `npm not found` | Instale Node.js: https://nodejs.org/ |
| Porta 3000 em uso | `npm start` em outra porta (ver BANCO_DE_DADOS.md) |
| Login não funciona | Verifique se o servidor está rodando (`npm start`) |
| Dados não salvam | Verifique permissões da pasta |

---

## ✨ Funcionalidades

✅ Cadastro de usuários com validação  
✅ Login com autenticação  
✅ Senhas criptografadas com bcrypt  
✅ Banco de dados SQLite  
✅ Logs de acesso  
✅ Interface responsiva e moderna  
✅ Animações suaves  
✅ Design verde e amarelo  

---

## 📞 Comandos Úteis

```bash
# Iniciar servidor
npm start

# Iniciar com auto-reload (desenvolvimento)
npm run dev

# Listar usuários
node utils.js usuarios

# Ver logs
node utils.js logs

# Criar usuário teste
node utils.js criar

# Resetar banco (⚠️ deleta tudo!)
node utils.js reset --confirm
```

---

## 🎓 Aprender Mais

Este projeto usa:
- **HTML/CSS/JS** - Frontend
- **Node.js + Express** - Backend
- **SQLite** - Banco de dados
- **bcrypt** - Criptografia de senhas

Leia os arquivos `.md` para documentação completa!

---

**Bom desenvolvimento! 🚀**
