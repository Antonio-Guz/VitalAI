// auth.js - Sistema de autenticación completo

// ===== CONFIGURACIÓN =====
const AUTH_CONFIG = {
    demoUser: {
        email: 'usuario@demo.com',
        password: 'demo123',
        nombre: 'Usuario Demo',
        edad: 30,
        nivelActividad: 'moderado'
    }
};

// ===== UTILIDADES =====

// Toggle visibilidad de contraseña
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Mostrar modal de error
function showErrorModal(message) {
    const modal = document.getElementById('errorModal');
    const errorMsg = document.getElementById('errorMessage');
    
    if (modal && errorMsg) {
        errorMsg.textContent = message;
        modal.style.display = 'flex';
        
        // Cerrar al hacer clic fuera
        window.onclick = function(event) {
            if (event.target === modal) {
                closeModal();
            }
        };
    } else {
        alert(message);
    }
}

// Cerrar modal
function closeModal() {
    const modal = document.getElementById('errorModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// ===== LOGIN =====

// Manejar inicio de sesión
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember')?.checked || false;
    
    // Validar campos vacíos
    if (!email || !password) {
        showErrorModal('Por favor completa todos los campos');
        return;
    }
    
    // Mostrar loading
    const btnLogin = document.getElementById('btnLogin');
    const originalText = btnLogin.innerHTML;
    btnLogin.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Iniciando sesión...';
    btnLogin.disabled = true;
    
    // Simular verificación en servidor
    setTimeout(() => {
        // Verificar credenciales (demo)
        if (email === AUTH_CONFIG.demoUser.email && password === AUTH_CONFIG.demoUser.password) {
            // Login exitoso
            const userData = {
                email: email,
                nombre: AUTH_CONFIG.demoUser.nombre,
                edad: AUTH_CONFIG.demoUser.edad,
                nivelActividad: AUTH_CONFIG.demoUser.nivelActividad,
                loginTime: new Date().toISOString()
            };
            
            // Guardar en localStorage
            localStorage.setItem('vitalai_user', JSON.stringify(userData));
            
            // Si "recordarme" está activado, guardar preferencia
            if (remember) {
                localStorage.setItem('vitalai_remember', 'true');
            }
            
            // Redirigir al dashboard
            window.location.href = 'dashboard.html';
        } else {
            // Login fallido
            btnLogin.innerHTML = originalText;
            btnLogin.disabled = false;
            showErrorModal('Correo o contraseña incorrectos');
        }
    }, 1000);
    
    return false;
}

// ===== VERIFICACIÓN DE SESIÓN =====

// Verificar si hay sesión activa
function checkAuth() {
    const user = localStorage.getItem('vitalai_user');
    const currentPath = window.location.pathname;
    
    // Si estamos en páginas de auth pero hay sesión, redirigir al dashboard
    if (user) {
        if (currentPath.includes('login.html') || currentPath.includes('registro.html') || currentPath.endsWith('index.html')) {
            window.location.href = 'pages/dashboard.html';
        }
    } else {
        // Si no hay sesión y estamos en dashboard, redirigir al login
        if (currentPath.includes('dashboard.html')) {
            window.location.href = 'login.html';
        }
    }
}

// Cerrar sesión
function logout() {
    localStorage.removeItem('vitalai_user');
    localStorage.removeItem('vitalai_remember');
    window.location.href = 'login.html';
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    
    // Si hay hash en la URL, mostrar modal de error (para mensajes desde registro)
    if (window.location.hash === '#registro-exitoso') {
        // Podríamos mostrar un mensaje de éxito aquí
        console.log('Registro exitoso');
    }
});

// Exponer funciones globalmente
window.togglePassword = togglePassword;
window.handleLogin = handleLogin;
window.logout = logout;
window.closeModal = closeModal;