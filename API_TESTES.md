# 🧪 Exemplos de Teste da API

Este arquivo contém exemplos de como testar a API usando **curl** (terminal) ou ferramentas como **Postman** e **Insomnia**.

## 📍 Base da API
```
http://localhost:3000/api
```

---

## 🚀 Quick Start

### 1. Iniciar o servidor
```bash
npm start
```

### 2. Em outro terminal, testar:
```bash
# Testar se o servidor está online
curl http://localhost:3000/api/health
```

---

## 🧪 Testes com cURL

### ✅ Cadastro de Novo Usuário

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

---

### ❌ Cadastro Duplicado (erro)

```bash
curl -X POST http://localhost:3000/api/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@example.com",
    "senha": "senha123"
  }'
```

**Resposta (erro):**
```json
{
  "sucesso": false,
  "mensagem": "Email já cadastrado"
}
```

---

### ✅ Login Correto

```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "joao@example.com",
    "senha": "senha123"
  }'
```

**Resposta:**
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

---

### ❌ Login com Senha Errada

```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "joao@example.com",
    "senha": "senhaerrada"
  }'
```

**Resposta:**
```json
{
  "sucesso": false,
  "mensagem": "Senha incorreta"
}
```

---

### 📋 Listar Todos os Usuários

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

### 📊 Listar Logs de Acesso

```bash
curl http://localhost:3000/api/logs
```

**Resposta:**
```json
{
  "sucesso": true,
  "total": 3,
  "logs": [
    {
      "id": 3,
      "nome": "Maria Santos",
      "email": "maria@example.com",
      "tipo_evento": "login",
      "data_evento": "2026-04-10 11:50:30"
    },
    {
      "id": 2,
      "nome": "João Silva",
      "email": "joao@example.com",
      "tipo_evento": "cadastro",
      "data_evento": "2026-04-10 10:30:15"
    }
  ]
}
```

---

### 🏥 Health Check

```bash
curl http://localhost:3000/api/health
```

**Resposta:**
```json
{
  "status": "ok",
  "servidor": "Rodando na porta 3000",
  "banco": "SQLite conectado"
}
```

---

### ⚠️ Resetar Banco (apenas testes)

```bash
curl -X DELETE http://localhost:3000/api/reset-database
```

**Resposta:**
```json
{
  "sucesso": true,
  "mensagem": "Banco de dados resetado com sucesso"
}
```

---

## 📱 Testes com Postman/Insomnia

### Importar Collection

#### 1. **Postman** (https://www.postman.com/)

Crie uma nova Collection com estas requisições:

**POST - Cadastro**
```
POST http://localhost:3000/api/cadastro
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@example.com",
  "senha": "senha123"
}
```

**POST - Login**
```
POST http://localhost:3000/api/login
Content-Type: application/json

{
  "username": "joao@example.com",
  "senha": "senha123"
}
```

**GET - Usuários**
```
GET http://localhost:3000/api/usuarios
```

**GET - Logs**
```
GET http://localhost:3000/api/logs
```

---

#### 2. **Insomnia** (https://insomnia.rest/)

Similar ao Postman. Crie um novo Workspace e adicione as requisições acima.

---

## 🔄 Fluxo Completo de Teste

### Cenário 1: Novo Usuário

```bash
# 1. Cadastrar
curl -X POST http://localhost:3000/api/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Pedro Costa",
    "email": "pedro@example.com",
    "senha": "senha456"
  }'

# 2. Fazer login
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "pedro@example.com",
    "senha": "senha456"
  }'

# 3. Ver todos os usuarios
curl http://localhost:3000/api/usuarios

# 4. Ver logs
curl http://localhost:3000/api/logs
```

---

### Cenário 2: Testes de Erro

```bash
# Tentar cadastrar sem email
curl -X POST http://localhost:3000/api/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Ana Silva",
    "senha": "senha123"
  }'
# Resposta: "Nome, email e senha são obrigatórios"

# Tentar cadastrar com senha muito curta
curl -X POST http://localhost:3000/api/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Ana Silva",
    "email": "ana@example.com",
    "senha": "abc"
  }'
# Resposta: "Senha deve ter no mínimo 6 caracteres"

# Tentar login com email não registrado
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "naoexiste@example.com",
    "senha": "senha123"
  }'
# Resposta: "Usuário não encontrado"
```

---

## 💡 Dicas de Teste

### 1. Usando PowerShell (Windows)
```powershell
# O curl funciona nativamente no PowerShell 7+
curl.exe -X POST http://localhost:3000/api/cadastro `
  -Headers @{'Content-Type'='application/json'} `
  -Body '{"nome":"João","email":"joao@test.com","senha":"senha123"}'
```

### 2. Salvar respostas em arquivo
```bash
curl http://localhost:3000/api/usuarios > usuarios.json
```

### 3. Ver headers da resposta
```bash
curl -i http://localhost:3000/api/usuarios
```

### 4. Ver informações detalhadas
```bash
curl -v http://localhost:3000/api/usuarios
```

---

## 🐛 Troubleshoot

### Erro: "Connection refused"
- Verifique se o servidor está rodando: `npm start`
- Verifique se a URL está correta: `http://localhost:3000`

### Erro: "invalid json"
- Certifique-se que o JSON está bem formado
- Use aspas duplas (`"`) em JSON, não simples (`'`)

### Erro: "CORS error"
- Isso não deve acontecer neste projeto (CORS está ativado)
- Se acontecer, verifique o `server.js`

---

## 📊 Exemplo de Uso Completo

```bash
#!/bin/bash
# salve como: teste.sh
# execute com: bash teste.sh

BASE_URL="http://localhost:3000/api"

echo "🧪 Testando API de Login"
echo ""

# 1. Registrar novo usuário
echo "1️⃣  Cadastrando usuário..."
RESPONSE=$(curl -s -X POST $BASE_URL/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Teste User",
    "email": "teste-'$(date +%s)'@example.com",
    "senha": "teste123"
  }')

echo "$RESPONSE" | jq .

# 2. Fazer login
echo ""
echo "2️⃣  Fazendo login..."
EMAIL=$(echo "$RESPONSE" | jq -r '.usuario.email')
curl -s -X POST $BASE_URL/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "'$EMAIL'",
    "senha": "teste123"
  }' | jq .

# 3. Listar usuários
echo ""
echo "3️⃣  Listando usuários..."
curl -s $BASE_URL/usuarios | jq .

echo ""
echo "✅ Testes completos!"
```

---

## 📚 Referências

- [cURL Documentation](https://curl.se/docs/)
- [Postman Documentation](https://learning.postman.com/)
- [Insomnia Documentation](https://docs.insomnia.rest/)
- [HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)

---

**Sucesso nos testes! 🎉**
