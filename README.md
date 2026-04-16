# 🔐 Tela de Login Moderna e Responsiva

Um sistema de autenticação moderno e responsivo com tela de login e cadastro, construído com **HTML**, **CSS** e **JavaScript puro**.

## 🎨 Características

### Design
- ✅ **Layout centralizado** em card com design clean UI
- ✅ **Gradiente verde e amarelo** inspirado na Polícia Federal
- ✅ **Design responsivo** para todos os dispositivos (mobile, tablet, desktop)
- ✅ **Bordas arredondadas** e sombras suaves
- ✅ **Efeitos visuais** (hover, focus, transições)
- ✅ **Animações suaves** entre telas

### Funcionalidades
- ✅ **Tela de Login** com campos de usuário e senha
- ✅ **Tela de Cadastro** (modal) com validação completa
- ✅ **Toggle de visibilidade de senha** (ícone de olho)
- ✅ **Validação em tempo real** com feedback visual
- ✅ **Modal de sucesso** com mensagens personalizadas
- ✅ **Navegação suave** entre telas com animação

### Validações
- ✅ Campos obrigatórios não podem estar vazios
- ✅ Senha requer mínimo 6 caracteres
- ✅ Validação de formato de email
- ✅ Confirmação de senha deve corresponder
- ✅ Nome deve ter mínimo 3 caracteres
- ✅ Feedback visual em tempo real (bordas vermelhas para erros)

## 📁 Estrutura de Arquivos

```
login_user/
├── index.html          # Estrutura HTML (semântica)
├── styles.css          # Estilo CSS (design responsivo)
├── script.js           # Lógica JavaScript (validações e interações)
└── README.md           # Este arquivo
```

## 🚀 Como Usar

### 1. Abrir no navegador
Simplesmente abra o arquivo `index.html` em seu navegador preferido.

```bash
# No Windows (PowerShell)
start index.html

# No Linux/Mac
open index.html
```

### 2. Ou use um servidor local
Você pode usar Python, Node.js ou qualquer servidor HTTP:

```bash
# Python 3
python -m http.server 8000

# Node.js (com http-server instalado)
npx http-server

# Depois acesse: http://localhost:8000
```

## 🎯 Fluxo de Uso

1. **Tela de Login** - Preencha usuário e senha
   - Clique em "Cadastre-se" para ir para o formulário de cadastro
   - Validação em tempo real ao desfocar dos campos

2. **Tela de Cadastro** - Preencha os dados
   - Nome, Email, Senha e Confirmação de Senha
   - Clique em "Faça login" para voltar ao login
   - Validação completa com feedback visual

3. **Modal de Sucesso** - Confirmação
   - Aparece após login ou cadastro bem-sucedido
   - Após cadastro, volta automaticamente ao login em 2 segundos

## 🎨 Cores e Temas

### Paleta de Cores
```css
--color-primary: #10b981         /* Verde principal */
--color-secondary: #fcd34d       /* Amarelo suave */
--color-dark: #1f2937            /* Cinzento escuro */
--color-light: #f3f4f6           /* Cinzento claro */
--color-white: #ffffff           /* Branco */
--color-error: #ef4444           /* Vermelho para erros */
--color-success: #059669         /* Verde escuro (sucesso) */
```

### Inspiração
O design foi inspirado nas cores da Polícia Federal (verde e amarelo), criando um visual profissional e moderno.

## 🧪 Testando as Validações

### Login válido
- Username: qualquer texto
- Senha: mínimo 6 caracteres

### Cadastro válido
- Nome: mínimo 3 caracteres
- Email: formato válido (ex: usuario@exemplo.com)
- Senha: mínimo 6 caracteres
- Confirmação: deve corresponder à senha

### Casos de erro
- Campo vazio: mensagem "Campo obrigatório"
- Senha curta: mensagem sobre mínimo de caracteres
- Email inválido: mensagem "Digite um email válido"
- Senhas não correspondem: mensagem de aviso

## 🔧 Customização

### Mudar cores
Edite o arquivo `styles.css` e modifique as variáveis CSS:

```css
:root {
    --color-primary: #seu-verde;
    --color-secondary: #seu-amarelo;
    /* ... outras cores ... */
}
```

### Mudar textos
Edite o arquivo `index.html` para alterar labels, placeholders ou mensagens.

### Adicionar campos
1. Adicione o input no HTML
2. Selecione o elemento no JavaScript
3. Adicione validação apropriada

## 📱 Responsividade

O design é totalmente responsivo:
- **Desktop**: Layout ideal entre 421px - 1920px+
- **Tablet**: 480px - 768px (ajuste automático)
- **Mobile**: 320px - 480px (otimizado para pequenas telas)

## ♿ Acessibilidade

- ✅ Semantic HTML
- ✅ Labels associados aos inputs
- ✅ Mensagens de erro descritivas
- ✅ Foco visual destacado
- ✅ Contraste apropriado de cores
- ✅ Suporte a navegação por teclado

## 🎬 Animações

- **Transição entre formulários**: 300ms suave
- **Entrada da tela**: slide down com fade
- **Modal de sucesso**: slide up com fade
- **Efeitos de hover**: transformações suaves
- **Estado de foco**: sombra e destaque

## 💡 Dicas de Desenvolvimento

### Adicionar integração com backend
```javascript
// No listener do formulário (script.js)
loginFormElement.addEventListener('submit', async function (event) {
    event.preventDefault();

    if (validateLoginForm()) {
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: usernameInput.value,
                    password: passwordInput.value
                })
            });
            
            if (response.ok) {
                // Sucesso
                showSuccessModal('Login realizado!');
            }
        } catch (error) {
            console.error('Erro:', error);
        }
    }
});
```

### Debug
Abra o Console do navegador (F12) para ver:
- Validações em progresso
- Mensagens de erro
- Estados das transições

## 📋 Requisitos Atendidos

- [x] Campo de entrada para nome de usuário
- [x] Campo de entrada para senha
- [x] Botão de login
- [x] Link/botão para "Não tem conta? Cadastre-se"
- [x] Modal de cadastro com Nome, Email, Senha, Confirmação
- [x] Layout centralizado em card
- [x] Gradiente verde e amarelo
- [x] Design clean UI moderno
- [x] Bordas arredondadas
- [x] Sombras suaves
- [x] Inputs com foco destacado
- [x] Botões com efeito hover
- [x] HTML, CSS e JavaScript puro
- [x] Validação básica de campos
- [x] Mínimo 6 caracteres em senha
- [x] Feedback visual para erros
- [x] Animação suave entre telas
- [x] Código organizado e comentado
- [x] Separação clara (HTML, CSS, JS)

## 🐛 Troubleshooting

### Formulário não responde
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Recarregue a página (Ctrl+R ou Cmd+R)

### Estilos não aparecem
- Verifique se `styles.css` está no mesmo diretório que `index.html`
- Certifique-se de que o caminho está correto

### Validações não funcionam
- Abra o console (F12) e procure por erros
- Verifique se `script.js` está carregando corretamente

## 📞 Suporte

Para mais informações ou customizações, revise:
1. **HTML**: Estrutura dos formulários
2. **CSS**: Estilos e layout (`styles.css`)
3. **JavaScript**: Lógica de validação (`script.js`)

---

**Desenvolvido com ❤️ usando HTML, CSS e JavaScript puro**
