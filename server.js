// ========================================
// SERVIDOR BACKEND COM NODE.JS + EXPRESS
// ========================================

require('dotenv').config();
const express = require('express');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');
const { Pool } = require('pg');

// Inicializar Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ========================================
// CONFIGURAÇÃO DO BANCO DE DADOS (PostgreSQL)
// ========================================

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

async function inicializarDB() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id SERIAL PRIMARY KEY,
            nome VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            senha TEXT NOT NULL,
            funcao VARCHAR(50) DEFAULT 'usuario',
            data_criacao TIMESTAMPTZ DEFAULT NOW()
        )
    `);
    await pool.query(`
        CREATE TABLE IF NOT EXISTS logs (
            id SERIAL PRIMARY KEY,
            usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
            tipo_evento VARCHAR(50),
            data_evento TIMESTAMPTZ DEFAULT NOW()
        )
    `);
    console.log('✅ Banco de dados PostgreSQL pronto');
}

// ========================================
// ROTAS DE AUTENTICAÇÃO
// ========================================

/**
 * POST /api/cadastro
 * Cadastrar novo usuário
 */
app.post('/api/cadastro', async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({ sucesso: false, mensagem: 'Nome, email e senha são obrigatórios' });
        }

        if (senha.length < 6) {
            return res.status(400).json({ sucesso: false, mensagem: 'Senha deve ter no mínimo 6 caracteres' });
        }

        const existe = await pool.query('SELECT id FROM usuarios WHERE email = $1', [email]);
        if (existe.rows.length > 0) {
            return res.status(400).json({ sucesso: false, mensagem: 'Email já cadastrado' });
        }

        const senhaHash = await bcrypt.hash(senha, 10);
        const result = await pool.query(
            'INSERT INTO usuarios (nome, email, senha, funcao) VALUES ($1, $2, $3, $4) RETURNING id, nome, email',
            [nome, email, senhaHash, 'usuario']
        );
        const novoUsuario = result.rows[0];

        await pool.query('INSERT INTO logs (usuario_id, tipo_evento) VALUES ($1, $2)', [novoUsuario.id, 'cadastro']);

        res.status(201).json({ sucesso: true, mensagem: 'Cadastro realizado com sucesso!', usuario: novoUsuario });
    } catch (error) {
        console.error('Erro no cadastro:', error);
        res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
    }
});

/**
 * POST /api/login
 * Validar login de usuário
 */
app.post('/api/login', async (req, res) => {
    try {
        const { username, senha } = req.body;

        if (!username || !senha) {
            return res.status(400).json({ sucesso: false, mensagem: 'Usuário e senha são obrigatórios' });
        }

        const result = await pool.query('SELECT * FROM usuarios WHERE email = $1 OR nome = $1', [username]);
        const usuario = result.rows[0];

        if (!usuario) {
            return res.status(401).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) {
            return res.status(401).json({ sucesso: false, mensagem: 'Senha incorreta' });
        }

        await pool.query('INSERT INTO logs (usuario_id, tipo_evento) VALUES ($1, $2)', [usuario.id, 'login']);

        res.json({
            sucesso: true,
            mensagem: 'Login realizado com sucesso!',
            usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email }
        });
    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
    }
});

/**
 * GET /api/usuarios
 * Listar todos os usuários
 */
app.get('/api/usuarios', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, nome, email, funcao, data_criacao FROM usuarios ORDER BY data_criacao DESC');
        res.json({ sucesso: true, total: result.rows.length, usuarios: result.rows });
    } catch (error) {
        res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
    }
});

/**
 * GET /api/logs
 * Listar logs de acesso
 */
app.get('/api/logs', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT l.*, u.nome, u.email FROM logs l
            LEFT JOIN usuarios u ON l.usuario_id = u.id
            ORDER BY l.data_evento DESC LIMIT 100
        `);
        res.json({ sucesso: true, total: result.rows.length, logs: result.rows });
    } catch (error) {
        res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
    }
});

/**
 * DELETE /api/usuarios/:id
 * Deletar usuário por ID
 */
app.delete('/api/usuarios/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const result = await pool.query('DELETE FROM usuarios WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
        }
        res.json({ sucesso: true, mensagem: 'Usuário removido com sucesso' });
    } catch (error) {
        res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
    }
});

/**
 * PUT /api/usuarios/:id/funcao
 * Alterar função de um usuário
 */
app.put('/api/usuarios/:id/funcao', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { funcao } = req.body;
        if (!['usuario', 'administrador'].includes(funcao)) {
            return res.status(400).json({ sucesso: false, mensagem: 'Função inválida. Use "usuario" ou "administrador"' });
        }
        const result = await pool.query('UPDATE usuarios SET funcao = $1 WHERE id = $2 RETURNING id', [funcao, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
        }
        res.json({ sucesso: true, mensagem: `Função alterada para "${funcao}" com sucesso` });
    } catch (error) {
        res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
    }
});

/**
 * PUT /api/usuarios/:id/senha
 * Redefinir senha de um usuário
 */
app.put('/api/usuarios/:id/senha', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { novaSenha } = req.body;
        if (!novaSenha || novaSenha.length < 6) {
            return res.status(400).json({ sucesso: false, mensagem: 'A nova senha deve ter no mínimo 6 caracteres' });
        }
        const senhaHash = await bcrypt.hash(novaSenha, 10);
        const result = await pool.query('UPDATE usuarios SET senha = $1 WHERE id = $2 RETURNING id', [senhaHash, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
        }
        res.json({ sucesso: true, mensagem: 'Senha redefinida com sucesso' });
    } catch (error) {
        res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
    }
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', servidor: 'Rodando na porta ' + PORT, banco: 'PostgreSQL conectado' });
});

// ========================================
// INICIAR SERVIDOR
// ========================================

inicializarDB().then(() => {
    app.listen(PORT, () => {
        console.log(`
╔════════════════════════════════════════╗
║  🚀 Servidor de Login Rodando          ║
║  http://localhost:${PORT}                    ║
╚════════════════════════════════════════╝
        `);
    });
}).catch(err => {
    console.error('❌ Erro ao conectar ao banco de dados:', err.message);
    process.exit(1);
});

process.on('SIGINT', () => {
    pool.end();
    console.log('\n📊 Servidor encerrado.');
    process.exit(0);
});


// Inicializar Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ========================================
// CONFIGURAÇÃO DO BANCO DE DADOS
// ========================================

// ========================================
// BANCO DE DADOS (arquivo JSON)
// ========================================

const DB_PATH = path.join(__dirname, 'usuarios.json');

function lerDB() {
    if (!fs.existsSync(DB_PATH)) {
        const inicial = { usuarios: [], logs: [], proximoId: 1 };
        fs.writeFileSync(DB_PATH, JSON.stringify(inicial, null, 2));
        return inicial;
    }
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function salvarDB(dados) {
    fs.writeFileSync(DB_PATH, JSON.stringify(dados, null, 2));
}

console.log('✅ Banco de dados JSON pronto');

// ========================================
// ROTAS DE AUTENTICAÇÃO
// ========================================

/**
 * POST /api/cadastro
 * Cadastrar novo usuário
 */
app.post('/api/cadastro', async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        // Validações básicas
        if (!nome || !email || !senha) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Nome, email e senha são obrigatórios'
            });
        }

        if (senha.length < 6) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Senha deve ter no mínimo 6 caracteres'
            });
        }

        // Verificar se email já existe
        const db = lerDB();
        if (db.usuarios.find(u => u.email === email)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Email já cadastrado'
            });
        }

        // Criptografar senha
        const senhaHash = await bcrypt.hash(senha, 10);

        // Inserir usuário
        const novoUsuario = {
            id: db.proximoId++,
            nome,
            email,
            senha: senhaHash,
            funcao: 'usuario',
            data_criacao: new Date().toISOString()
        };
        db.usuarios.push(novoUsuario);

        // Registrar log
        db.logs.push({ usuario_id: novoUsuario.id, tipo_evento: 'cadastro', data_evento: new Date().toISOString() });
        salvarDB(db);

        res.status(201).json({
            sucesso: true,
            mensagem: 'Cadastro realizado com sucesso!',
            usuario: {
                id: novoUsuario.id,
                nome,
                email
            }
        });
    } catch (error) {
        console.error('Erro no cadastro:', error);
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro interno do servidor'
        });
    }
});

/**
 * POST /api/login
 * Validar login de usuário
 */
app.post('/api/login', async (req, res) => {
    try {
        const { username, senha } = req.body;

        // Validações básicas
        if (!username || !senha) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Usuário e senha são obrigatórios'
            });
        }

        // Buscar usuário (por email ou nome)
        const db = lerDB();
        const usuario = db.usuarios.find(u => u.email === username || u.nome === username);

        if (!usuario) {
            return res.status(401).json({
                sucesso: false,
                mensagem: 'Usuário não encontrado'
            });
        }

        // Verificar senha
        const senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (!senhaValida) {
            return res.status(401).json({
                sucesso: false,
                mensagem: 'Senha incorreta'
            });
        }

        // Registrar log de login
        db.logs.push({ usuario_id: usuario.id, tipo_evento: 'login', data_evento: new Date().toISOString() });
        salvarDB(db);

        // Sucesso no login
        res.json({
            sucesso: true,
            mensagem: 'Login realizado com sucesso!',
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });
    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro interno do servidor'
        });
    }
});

/**
 * GET /api/usuarios
 * Listar todos os usuários (apenas para admin/desenvolvimento)
 */
app.get('/api/usuarios', (req, res) => {
    const db = lerDB();
    const usuarios = db.usuarios.map(({ senha, ...u }) => u).sort((a, b) => new Date(b.data_criacao) - new Date(a.data_criacao));
    res.json({
        sucesso: true,
        total: usuarios.length,
        usuarios
    });
});

/**
 * GET /api/logs
 * Listar logs de acesso
 */
app.get('/api/logs', (req, res) => {
    const db = lerDB();
    const logs = db.logs
        .slice(-100)
        .reverse()
        .map(log => {
            const usuario = db.usuarios.find(u => u.id === log.usuario_id);
            return { ...log, nome: usuario?.nome, email: usuario?.email };
        });
    res.json({
        sucesso: true,
        total: logs.length,
        logs
    });
});

// ========================================
// ROTAS ADICIONAIS
// ========================================

/**
 * DELETE /api/usuarios/:id
 * Deletar usuário por ID
 */
app.delete('/api/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const db = lerDB();
    const index = db.usuarios.findIndex(u => u.id === id);
    if (index === -1) {
        return res.status(404).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
    }
    db.usuarios.splice(index, 1);
    db.logs = db.logs.filter(l => l.usuario_id !== id);
    salvarDB(db);
    res.json({ sucesso: true, mensagem: 'Usuário removido com sucesso' });
});

/**
 * PUT /api/usuarios/:id/funcao
 * Alterar função de um usuário
 */
app.put('/api/usuarios/:id/funcao', (req, res) => {
    const id = parseInt(req.params.id);
    const { funcao } = req.body;
    if (!['usuario', 'administrador'].includes(funcao)) {
        return res.status(400).json({ sucesso: false, mensagem: 'Função inválida. Use "usuario" ou "administrador"' });
    }
    const db = lerDB();
    const usuario = db.usuarios.find(u => u.id === id);
    if (!usuario) {
        return res.status(404).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
    }
    usuario.funcao = funcao;
    salvarDB(db);
    res.json({ sucesso: true, mensagem: `Função alterada para "${funcao}" com sucesso` });
});

/**
 * PUT /api/usuarios/:id/senha
 * Redefinir senha de um usuário
 */
app.put('/api/usuarios/:id/senha', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { novaSenha } = req.body;
        if (!novaSenha || novaSenha.length < 6) {
            return res.status(400).json({ sucesso: false, mensagem: 'A nova senha deve ter no mínimo 6 caracteres' });
        }
        const db = lerDB();
        const usuario = db.usuarios.find(u => u.id === id);
        if (!usuario) {
            return res.status(404).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
        }
        usuario.senha = await bcrypt.hash(novaSenha, 10);
        salvarDB(db);
        res.json({ sucesso: true, mensagem: 'Senha redefinida com sucesso' });
    } catch (error) {
        res.status(500).json({ sucesso: false, mensagem: 'Erro interno do servidor' });
    }
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        servidor: 'Rodando na porta ' + PORT,
        banco: 'SQLite conectado'
    });
});

/**
 * Deletar banco de dados (apenas para testes)
 */
app.delete('/api/reset-database', (req, res) => {
    salvarDB({ usuarios: [], logs: [], proximoId: 1 });
    res.json({
        sucesso: true,
        mensagem: 'Banco de dados resetado com sucesso'
    });
});

// ========================================
// INICIAR SERVIDOR
// ========================================

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║  🚀 Servidor de Login Rodando          ║
║  http://localhost:${PORT}                    ║
╚════════════════════════════════════════╝
    `);
    console.log('Endpoints disponíveis:');
    console.log('  POST   /api/cadastro         - Criar novo usuário');
    console.log('  POST   /api/login            - Fazer login');
    console.log('  GET    /api/usuarios         - Listar usuários');
    console.log('  GET    /api/logs             - Ver logs de acesso');
    console.log('  GET    /api/health           - Health check');
    console.log('  DELETE /api/reset-database   - Resetar banco (teste)');
});

// Fechar banco de dados ao encerrar
process.on('SIGINT', () => {
    console.log('\n📊 Servidor encerrado.');
    process.exit(0);
});
