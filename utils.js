#!/usr/bin/env node

/**
 * SCRIPT UTILITÁRIO PARA GERENCIAR O BANCO DE DADOS
 * 
 * Uso: node utils.js [comando]
 * 
 * Comandos:
 *   node utils.js usuarios  - Listar todos os usuários
 *   node utils.js logs      - Listar logs de acesso
 *   node utils.js reset     - Resetar banco de dados
 *   node utils.js criar     - Criar usuário de teste
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'usuarios.db');

// Conectar ao banco
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Erro ao conectar ao banco:', err);
        process.exit(1);
    }

    const comando = process.argv[2] || 'help';

    switch (comando) {
        case 'usuarios':
            listarUsuarios();
            break;
        case 'logs':
            listarLogs();
            break;
        case 'reset':
            resetarBanco();
            break;
        case 'criar':
            criarUsuarioTeste();
            break;
        case 'help':
        default:
            mostrarAjuda();
            break;
    }
});

/**
 * Listar todos os usuários
 */
function listarUsuarios() {
    console.log('\n📋 USUÁRIOS CADASTRADOS\n');

    db.all(
        'SELECT id, nome, email, data_criacao FROM usuarios ORDER BY data_criacao DESC',
        (err, usuarios) => {
            if (err) {
                console.error('❌ Erro:', err);
                db.close();
                process.exit(1);
            }

            if (usuarios.length === 0) {
                console.log('⚠️  Nenhum usuário cadastrado ainda.\n');
            } else {
                console.table(usuarios);
                console.log(`\n✅ Total: ${usuarios.length} usuário(s)\n`);
            }

            db.close();
        }
    );
}

/**
 * Listar logs de acesso
 */
function listarLogs() {
    console.log('\n📊 LOGS DE ACESSO\n');

    db.all(
        `SELECT la.id, u.nome, u.email, la.tipo_evento, la.data_evento 
         FROM logs_acesso la 
         JOIN usuarios u ON la.usuario_id = u.id 
         ORDER BY la.data_evento DESC`,
        (err, logs) => {
            if (err) {
                console.error('❌ Erro:', err);
                db.close();
                process.exit(1);
            }

            if (logs.length === 0) {
                console.log('⚠️  Nenhum log registrado ainda.\n');
            } else {
                console.table(logs);
                console.log(`\n✅ Total: ${logs.length} evento(s)\n`);
            }

            db.close();
        }
    );
}

/**
 * Resetar banco de dados
 */
function resetarBanco() {
    console.log('\n⚠️  ATENÇÃO: Você está prestes a deletar TODOS os dados!\n');

    // Confirmar
    const confirmacao = process.argv[3];
    if (confirmacao !== '--confirm') {
        console.log('❌ Cancelado. Use: node utils.js reset --confirm\n');
        db.close();
        process.exit(0);
    }

    db.serialize(() => {
        db.run('DROP TABLE IF EXISTS logs_acesso', (err1) => {
            if (err1) console.error('Erro ao deletar logs_acesso:', err1);
        });

        db.run('DROP TABLE IF EXISTS usuarios', (err2) => {
            if (err2) {
                console.error('❌ Erro ao deletar usuarios:', err2);
                db.close();
                process.exit(1);
            }

            console.log('✅ Banco resetado com sucesso!\n');
            console.log('Recrie as tabelas iniciando o servidor: npm start\n');

            db.close();
            process.exit(0);
        });
    });
}

/**
 * Criar usuário de teste
 */
function criarUsuarioTeste() {
    const bcrypt = require('bcrypt');

    console.log('\n➕ CRIANDO USUÁRIO DE TESTE\n');

    const nome = 'Usuário Teste';
    const email = `teste-${Date.now()}@example.com`;
    const senhaPlana = 'teste123';

    bcrypt.hash(senhaPlana, 10, (err, senhaHash) => {
        if (err) {
            console.error('❌ Erro ao criptografar senha:', err);
            db.close();
            process.exit(1);
        }

        db.run(
            'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senhaHash],
            function (err) {
                if (err) {
                    console.error('❌ Erro ao criar usuário:', err);
                    db.close();
                    process.exit(1);
                }

                console.log('✅ Usuário criado com sucesso!\n');
                console.log(`📧 Email: ${email}`);
                console.log(`🔐 Senha: ${senhaPlana}`);
                console.log(`🆔 ID: ${this.lastID}\n`);
                console.log('Teste fazer login com essas credenciais!\n');

                db.close();
                process.exit(0);
            }
        );
    });
}

/**
 * Mostrar ajuda
 */
function mostrarAjuda() {
    console.log(`
╔════════════════════════════════════════════════╗
║    UTILITÁRIOS DO BANCO DE DADOS               ║
╚════════════════════════════════════════════════╝

COMANDOS:

  node utils.js usuarios
  └─ Listar todos os usuários cadastrados

  node utils.js logs
  └─ Listar todos os logs de acesso

  node utils.js criar
  └─ Criar um usuário de teste

  node utils.js reset --confirm
  └─ ⚠️  DELETAR TODOS OS DADOS (precisa de --confirm)

  node utils.js help
  └─ Mostrar esta mensagem

EXEMPLOS:

  # Ver quem se cadastrou
  node utils.js usuarios

  # Ver histórico de logins
  node utils.js logs

  # Criar dados de teste
  node utils.js criar

NOTA:
  Execute esses comandos na mesma pasta do projeto.
  O servidor não precisa estar rodando.
    `);

    db.close();
}
