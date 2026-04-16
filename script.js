// ========================================
// CONFIGURAÇÃO DA API
// ========================================

const API_URL = 'http://localhost:3000/api';

// ========================================
// SELEÇÃO DE ELEMENTOS DO DOM
// ========================================

// Formulário de Login
const loginForm = document.getElementById('loginForm');
const loginFormElement = document.getElementById('loginFormElement');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');
const togglePassword = document.getElementById('togglePassword');

// Formulário de Cadastro
const registerForm = document.getElementById('registerForm');
const registerFormElement = document.getElementById('registerFormElement');
const fullnameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const registerPasswordInput = document.getElementById('registerPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const fullnameError = document.getElementById('fullnameError');
const emailError = document.getElementById('emailError');
const registerPasswordError = document.getElementById('registerPasswordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const toggleRegisterPassword = document.getElementById('toggleRegisterPassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

// Botões de Navegação
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');

// Modal de Sucesso
const successModal = document.getElementById('successModal');
const successMessage = document.getElementById('successMessage');
const closeModal = document.getElementById('closeModal');

// ========================================
// CONFIGURAÇÕES E CONSTANTES
// ========================================

const MIN_PASSWORD_LENGTH = 6;
const ANIMATION_DURATION = 300;

// ========================================
// FUNÇÕES UTILITÁRIAS
// ========================================

/**
 * Limpa mensagens de erro de um input
 * @param {HTMLElement} input - Elemento input
 * @param {HTMLElement} errorElement - Elemento de mensagem de erro
 */
function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.textContent = '';
}

/**
 * Exibe mensagem de erro de um input
 * @param {HTMLElement} input - Elemento input
 * @param {HTMLElement} errorElement - Elemento de mensagem de erro
 * @param {string} message - Mensagem de erro
 */
function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
}

/**
 * Valida se um campo não está vazio
 * @param {string} value - Valor do campo
 * @returns {boolean}
 */
function isNotEmpty(value) {
    return value.trim().length > 0;
}

/**
 * Valida formato de email
 * @param {string} email - Email a validar
 * @returns {boolean}
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Alterna a visibilidade de uma senha
 * @param {HTMLElement} input - Input de senha
 */
function togglePasswordVisibility(input) {
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

/**
 * Transiciona entre telas com animação
 * @param {HTMLElement} hideForm - Formulário a ocultar
 * @param {HTMLElement} showForm - Formulário a mostrar
 */
function transitionForms(hideForm, showForm) {
    hideForm.classList.add('hidden');
    setTimeout(() => {
        showForm.classList.remove('hidden');
        showForm.style.display = 'block';
    }, ANIMATION_DURATION / 2);
}

/**
 * Exibe o modal de sucesso
 * @param {string} message - Mensagem a exibir
 */
function showSuccessModal(message) {
    successMessage.textContent = message;
    successModal.classList.add('active');
}

/**
 * Fecha o modal de sucesso
 */
function closeSuccessModal() {
    successModal.classList.remove('active');
}

// ========================================
// VALIDAÇÃO DO FORMULÁRIO DE LOGIN
// ========================================

/**
 * Valida o formulário de login
 * @returns {boolean}
 */
function validateLoginForm() {
    let isValid = true;

    // Validar username
    if (!isNotEmpty(usernameInput.value)) {
        showError(usernameInput, usernameError, 'O nome de usuário é obrigatório');
        isValid = false;
    } else {
        clearError(usernameInput, usernameError);
    }

    // Validar password
    if (!isNotEmpty(passwordInput.value)) {
        showError(passwordInput, passwordError, 'A senha é obrigatória');
        isValid = false;
    } else if (passwordInput.value.length < MIN_PASSWORD_LENGTH) {
        showError(
            passwordInput,
            passwordError,
            `A senha deve ter no mínimo ${MIN_PASSWORD_LENGTH} caracteres`
        );
        isValid = false;
    } else {
        clearError(passwordInput, passwordError);
    }

    return isValid;
}

/**
 * Listener para o formulário de login
 */
loginFormElement.addEventListener('submit', async function (event) {
    event.preventDefault();

    if (validateLoginForm()) {
        const username = usernameInput.value;
        const senha = passwordInput.value;

        try {
            // Desabilitar botão durante requisição
            const botaoLogin = loginFormElement.querySelector('button[type="submit"]');
            botaoLogin.disabled = true;
            botaoLogin.textContent = 'Entrando...';

            // Fazer requisição para o servidor
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    senha
                })
            });

            const data = await response.json();

            // Reabilitar botão
            botaoLogin.disabled = false;
            botaoLogin.textContent = 'Entrar';

            if (data.sucesso) {
                // Login bem-sucedido
                showSuccessModal(`Bem-vindo, ${data.usuario.nome}! 🎉`);
                loginFormElement.reset();

                // Salvar dados do usuário no localStorage (opcional)
                localStorage.setItem('usuario', JSON.stringify(data.usuario));
                
                console.log('✅ Login realizado:', data.usuario);
            } else {
                // Erro de login
                showError(usernameInput, usernameError, data.mensagem);
                console.error('❌ Erro:', data.mensagem);
            }
        } catch (error) {
            console.error('❌ Erro na requisição:', error);
            showError(
                usernameInput,
                usernameError,
                'Erro ao conectar com o servidor. Verifique se o servidor está rodando.'
            );

            // Reabilitar botão
            const botaoLogin = loginFormElement.querySelector('button[type="submit"]');
            botaoLogin.disabled = false;
            botaoLogin.textContent = 'Entrar';
        }
    }
});

/**
 * Validação em tempo real para o campo de username
 */
usernameInput.addEventListener('blur', function () {
    if (!isNotEmpty(this.value)) {
        showError(usernameInput, usernameError, 'O nome de usuário é obrigatório');
    } else {
        clearError(usernameInput, usernameError);
    }
});

/**
 * Validação em tempo real para o campo de senha (login)
 */
passwordInput.addEventListener('blur', function () {
    if (!isNotEmpty(this.value)) {
        showError(passwordInput, passwordError, 'A senha é obrigatória');
    } else if (this.value.length < MIN_PASSWORD_LENGTH) {
        showError(
            passwordInput,
            passwordError,
            `A senha deve ter no mínimo ${MIN_PASSWORD_LENGTH} caracteres`
        );
    } else {
        clearError(passwordInput, passwordError);
    }
});

// ========================================
// VALIDAÇÃO DO FORMULÁRIO DE CADASTRO
// ========================================

/**
 * Valida o formulário de cadastro
 * @returns {boolean}
 */
function validateRegisterForm() {
    let isValid = true;

    // Validar nome completo
    if (!isNotEmpty(fullnameInput.value)) {
        showError(fullnameInput, fullnameError, 'O nome completo é obrigatório');
        isValid = false;
    } else if (fullnameInput.value.length < 3) {
        showError(fullnameInput, fullnameError, 'O nome deve ter no mínimo 3 caracteres');
        isValid = false;
    } else {
        clearError(fullnameInput, fullnameError);
    }

    // Validar email
    if (!isNotEmpty(emailInput.value)) {
        showError(emailInput, emailError, 'O email é obrigatório');
        isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, emailError, 'Digite um email válido');
        isValid = false;
    } else {
        clearError(emailInput, emailError);
    }

    // Validar senha
    if (!isNotEmpty(registerPasswordInput.value)) {
        showError(registerPasswordInput, registerPasswordError, 'A senha é obrigatória');
        isValid = false;
    } else if (registerPasswordInput.value.length < MIN_PASSWORD_LENGTH) {
        showError(
            registerPasswordInput,
            registerPasswordError,
            `A senha deve ter no mínimo ${MIN_PASSWORD_LENGTH} caracteres`
        );
        isValid = false;
    } else {
        clearError(registerPasswordInput, registerPasswordError);
    }

    // Validar confirmação de senha
    if (!isNotEmpty(confirmPasswordInput.value)) {
        showError(confirmPasswordInput, confirmPasswordError, 'Confirme sua senha');
        isValid = false;
    } else if (confirmPasswordInput.value !== registerPasswordInput.value) {
        showError(confirmPasswordInput, confirmPasswordError, 'As senhas não coincidem');
        isValid = false;
    } else {
        clearError(confirmPasswordInput, confirmPasswordError);
    }

    return isValid;
}

/**
 * Listener para o formulário de cadastro
 */
registerFormElement.addEventListener('submit', async function (event) {
    event.preventDefault();

    if (validateRegisterForm()) {
        const nome = fullnameInput.value;
        const email = emailInput.value;
        const senha = registerPasswordInput.value;

        try {
            // Desabilitar botão durante requisição
            const botaoCadastro = registerFormElement.querySelector('button[type="submit"]');
            botaoCadastro.disabled = true;
            botaoCadastro.textContent = 'Cadastrando...';

            // Fazer requisição para o servidor
            const response = await fetch(`${API_URL}/cadastro`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nome,
                    email,
                    senha
                })
            });

            const data = await response.json();

            // Reabilitar botão
            botaoCadastro.disabled = false;
            botaoCadastro.textContent = 'Cadastrar';

            if (data.sucesso) {
                // Cadastro bem-sucedido
                showSuccessModal(`Parabéns, ${nome}! Cadastro realizado com sucesso! 🎉`);
                registerFormElement.reset();

                console.log('✅ Cadastro realizado:', data.usuario);

                // Voltar para login após 2 segundos
                setTimeout(() => {
                    closeSuccessModal();
                    transitionForms(registerForm, loginForm);
                }, 2000);
            } else {
                // Erro de cadastro
                showError(emailInput, emailError, data.mensagem);
                console.error('❌ Erro:', data.mensagem);

                // Reabilitar botão em caso de erro
                botaoCadastro.disabled = false;
                botaoCadastro.textContent = 'Cadastrar';
            }
        } catch (error) {
            console.error('❌ Erro na requisição:', error);
            showError(
                emailInput,
                emailError,
                'Erro ao conectar com o servidor. Verifique se o servidor está rodando.'
            );

            // Reabilitar botão
            const botaoCadastro = registerFormElement.querySelector('button[type="submit"]');
            botaoCadastro.disabled = false;
            botaoCadastro.textContent = 'Cadastrar';
        }
    }
});

/**
 * Validação em tempo real para o campo de nome
 */
fullnameInput.addEventListener('blur', function () {
    if (!isNotEmpty(this.value)) {
        showError(fullnameInput, fullnameError, 'O nome completo é obrigatório');
    } else if (this.value.length < 3) {
        showError(fullnameInput, fullnameError, 'O nome deve ter no mínimo 3 caracteres');
    } else {
        clearError(fullnameInput, fullnameError);
    }
});

/**
 * Validação em tempo real para o campo de email
 */
emailInput.addEventListener('blur', function () {
    if (!isNotEmpty(this.value)) {
        showError(emailInput, emailError, 'O email é obrigatório');
    } else if (!isValidEmail(this.value)) {
        showError(emailInput, emailError, 'Digite um email válido');
    } else {
        clearError(emailInput, emailError);
    }
});

/**
 * Validação em tempo real para o campo de senha (cadastro)
 */
registerPasswordInput.addEventListener('blur', function () {
    if (!isNotEmpty(this.value)) {
        showError(registerPasswordInput, registerPasswordError, 'A senha é obrigatória');
    } else if (this.value.length < MIN_PASSWORD_LENGTH) {
        showError(
            registerPasswordInput,
            registerPasswordError,
            `A senha deve ter no mínimo ${MIN_PASSWORD_LENGTH} caracteres`
        );
    } else {
        clearError(registerPasswordInput, registerPasswordError);
    }
});

/**
 * Validação em tempo real para o campo de confirmação de senha
 */
confirmPasswordInput.addEventListener('blur', function () {
    if (!isNotEmpty(this.value)) {
        showError(confirmPasswordInput, confirmPasswordError, 'Confirme sua senha');
    } else if (this.value !== registerPasswordInput.value) {
        showError(confirmPasswordInput, confirmPasswordError, 'As senhas não coincidem');
    } else {
        clearError(confirmPasswordInput, confirmPasswordError);
    }
});

// ========================================
// ALTERNÂNCIA ENTRE FORMULÁRIOS
// ========================================

/**
 * Listener para mudar para o formulário de cadastro
 */
switchToRegister.addEventListener('click', function (event) {
    event.preventDefault();
    transitionForms(loginForm, registerForm);
});

/**
 * Listener para mudar para o formulário de login
 */
switchToLogin.addEventListener('click', function (event) {
    event.preventDefault();
    transitionForms(registerForm, loginForm);
});

// ========================================
// TOGGLE DE VISIBILIDADE DE SENHA
// ========================================

/**
 * Listener para mostrar/ocultar a senha (login)
 */
togglePassword.addEventListener('click', function (event) {
    event.preventDefault();
    togglePasswordVisibility(passwordInput);
});

/**
 * Listener para mostrar/ocultar a senha (cadastro)
 */
toggleRegisterPassword.addEventListener('click', function (event) {
    event.preventDefault();
    togglePasswordVisibility(registerPasswordInput);
});

/**
 * Listener para mostrar/ocultar a confirmação de senha
 */
toggleConfirmPassword.addEventListener('click', function (event) {
    event.preventDefault();
    togglePasswordVisibility(confirmPasswordInput);
});

// ========================================
// GESTÃO DO MODAL DE SUCESSO
// ========================================

/**
 * Listener para fechar o modal
 */
closeModal.addEventListener('click', function () {
    closeSuccessModal();

    // Se ainda estamos no formulário de login, retornar para ele
    if (!loginForm.classList.contains('hidden')) {
        // Já estamos no login
    }
});

/**
 * Fechar o modal ao clicar fora dele
 */
successModal.addEventListener('click', function (event) {
    if (event.target === successModal) {
        closeSuccessModal();
    }
});

// ========================================
// INICIALIZAÇÃO
// ========================================

/**
 * Inicializa a aplicação
 */
function initializeApp() {
    // Garantir que o formulário de login começa visível
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');

    // Opcional: Focar no primeiro campo de input
    usernameInput.focus();
}

// Chamar a inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', initializeApp);
