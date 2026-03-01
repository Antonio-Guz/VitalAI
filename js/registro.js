// registro.js - Sistema de registro con múltiples pasos

// ===== CONFIGURACIÓN =====
let currentStep = 1;
const totalSteps = 3;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si ya hay sesión
    const user = localStorage.getItem('vitalai_user');
    if (user) {
        window.location.href = 'dashboard.html';
    }
    
    // Configurar event listeners
    setupPasswordStrength();
    setupRealTimeValidation();
    updateNavigationButtons();
    
    // Precargar datos de ejemplo
    loadDemoData();
});

// ===== NAVEGACIÓN ENTRE PASOS =====

// Siguiente paso
function nextStep() {
    if (currentStep < totalSteps) {
        // Validar paso actual antes de avanzar
        if (validateStep(currentStep)) {
            // Si es paso 1, guardar datos básicos
            if (currentStep === 1) {
                saveStep1Data();
            }
            
            // Ocultar paso actual
            document.getElementById(`step${currentStep}`).classList.remove('active');
            
            // Avanzar paso
            currentStep++;
            
            // Mostrar nuevo paso
            document.getElementById(`step${currentStep}`).classList.add('active');
            
            // Actualizar barra de progreso
            updateProgressBar();
            
            // Si es paso 3, mostrar resumen
            if (currentStep === 3) {
                showDataSummary();
            }
        }
    }
    
    updateNavigationButtons();
}

// Paso anterior
function prevStep() {
    if (currentStep > 1) {
        // Ocultar paso actual
        document.getElementById(`step${currentStep}`).classList.remove('active');
        
        // Retroceder paso
        currentStep--;
        
        // Mostrar paso anterior
        document.getElementById(`step${currentStep}`).classList.add('active');
        
        // Actualizar barra de progreso
        updateProgressBar();
    }
    
    updateNavigationButtons();
}

// Actualizar barra de progreso
function updateProgressBar() {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((step, index) => {
        if (index + 1 === currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Actualizar botones de navegación
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (prevBtn) {
        prevBtn.disabled = currentStep === 1;
    }
    
    if (nextBtn && submitBtn) {
        if (currentStep === totalSteps) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'flex';
        } else {
            nextBtn.style.display = 'flex';
            submitBtn.style.display = 'none';
        }
    }
}

// ===== VALIDACIONES =====

// Validar paso específico
function validateStep(step) {
    switch(step) {
        case 1:
            return validateStep1();
        case 2:
            return validateStep2();
        default:
            return true;
    }
}

// Validar paso 1 (datos básicos)
function validateStep1() {
    let isValid = true;
    
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm-password');
    const edad = document.getElementById('edad');
    
    // Validar nombre
    if (nombre.value.trim().length < 3) {
        showFieldError(nombre, 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
    } else {
        clearFieldError(nombre);
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        showFieldError(email, 'Ingresa un correo válido');
        isValid = false;
    } else {
        clearFieldError(email);
    }
    
    // Validar contraseña
    if (password.value.length < 6) {
        showFieldError(password, 'La contraseña debe tener al menos 6 caracteres');
        isValid = false;
    } else {
        clearFieldError(password);
    }
    
    // Validar confirmación
    if (password.value !== confirmPassword.value) {
        showFieldError(confirmPassword, 'Las contraseñas no coinciden');
        isValid = false;
    } else {
        clearFieldError(confirmPassword);
    }
    
    // Validar edad
    const age = parseInt(edad.value);
    if (isNaN(age) || age < 13 || age > 100) {
        showFieldError(edad, 'Debes tener entre 13 y 100 años');
        isValid = false;
    } else {
        clearFieldError(edad);
    }
    
    return isValid;
}

// Validar paso 2 (preferencias)
function validateStep2() {
    let isValid = true;
    
    const nivelActividad = document.getElementById('nivel-actividad');
    const objetivo = document.getElementById('objetivo');
    
    if (!nivelActividad.value) {
        showFieldError(nivelActividad, 'Selecciona tu nivel de actividad');
        isValid = false;
    } else {
        clearFieldError(nivelActividad);
    }
    
    if (!objetivo.value) {
        showFieldError(objetivo, 'Selecciona tu objetivo principal');
        isValid = false;
    } else {
        clearFieldError(objetivo);
    }
    
    return isValid;
}

// Mostrar error en campo
function showFieldError(field, message) {
    const inputGroup = field.closest('.input-group');
    if (inputGroup) {
        inputGroup.classList.add('error');
        
        let errorMsg = inputGroup.querySelector('.error-message');
        if (!errorMsg) {
            errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            inputGroup.appendChild(errorMsg);
        }
        errorMsg.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    }
}

// Limpiar error de campo
function clearFieldError(field) {
    const inputGroup = field.closest('.input-group');
    if (inputGroup) {
        inputGroup.classList.remove('error');
        const errorMsg = inputGroup.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    }
}

// ===== FORTALEZA DE CONTRASEÑA =====

function setupPasswordStrength() {
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const strength = calculatePasswordStrength(this.value);
            updateStrengthIndicator(strength);
        });
    }
}

function calculatePasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength += 25;
    if (password.match(/[a-z]+/)) strength += 25;
    if (password.match(/[A-Z]+/)) strength += 25;
    if (password.match(/[0-9]+/)) strength += 25;
    
    return Math.min(strength, 100);
}

function updateStrengthIndicator(strength) {
    const bar = document.querySelector('.strength-bar');
    const text = document.querySelector('.strength-text');
    
    if (bar && text) {
        bar.style.width = strength + '%';
        
        if (strength < 30) {
            bar.style.backgroundColor = '#ff4444';
            text.textContent = 'Débil';
        } else if (strength < 60) {
            bar.style.backgroundColor = '#ffbb33';
            text.textContent = 'Media';
        } else {
            bar.style.backgroundColor = '#00C851';
            text.textContent = 'Fuerte';
        }
    }
}

// ===== VALIDACIÓN EN TIEMPO REAL =====

function setupRealTimeValidation() {
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value && !emailRegex.test(this.value)) {
                showFieldError(this, 'Correo inválido');
            }
        });
    }
    
    const confirmPassword = document.getElementById('confirm-password');
    const password = document.getElementById('password');
    
    if (confirmPassword && password) {
        confirmPassword.addEventListener('input', function() {
            if (this.value && this.value !== password.value) {
                showFieldError(this, 'Las contraseñas no coinciden');
            } else if (this.value) {
                clearFieldError(this);
            }
        });
    }
}

// ===== GUARDAR DATOS =====

function saveStep1Data() {
    // Los datos se guardan al final, solo validamos aquí
    console.log('Paso 1 validado');
}

function showDataSummary() {
    const summary = document.getElementById('dataSummary');
    if (!summary) return;
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const edad = document.getElementById('edad').value;
    const genero = document.getElementById('genero').options[document.getElementById('genero').selectedIndex].text;
    const nivel = document.getElementById('nivel-actividad').options[document.getElementById('nivel-actividad').selectedIndex].text;
    const objetivo = document.getElementById('objetivo').options[document.getElementById('objetivo').selectedIndex].text;
    const tiempo = document.querySelector('input[name="tiempo"]:checked')?.value || '30';
    
    summary.innerHTML = `
        <div class="summary-item"><strong>Nombre:</strong> ${nombre}</div>
        <div class="summary-item"><strong>Email:</strong> ${email}</div>
        <div class="summary-item"><strong>Edad:</strong> ${edad} años</div>
        <div class="summary-item"><strong>Género:</strong> ${genero}</div>
        <div class="summary-item"><strong>Actividad:</strong> ${nivel}</div>
        <div class="summary-item"><strong>Objetivo:</strong> ${objetivo}</div>
        <div class="summary-item"><strong>Tiempo:</strong> ${tiempo} min/día</div>
    `;
}

// ===== MANEJAR REGISTRO =====

function handleRegistro(event) {
    event.preventDefault();
    
    if (!validateStep(1) || !validateStep(2)) {
        alert('Por favor completa todos los campos correctamente');
        return false;
    }
    
    if (!document.getElementById('terminos').checked) {
        alert('Debes aceptar los términos y condiciones');
        return false;
    }
    
    // Mostrar loading
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creando cuenta...';
    submitBtn.disabled = true;
    
    // Recopilar datos
    const userData = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
        edad: parseInt(document.getElementById('edad').value),
        genero: document.getElementById('genero').value,
        nivelActividad: document.getElementById('nivel-actividad').value,
        objetivo: document.getElementById('objetivo').value,
        tiempoDisponible: document.querySelector('input[name="tiempo"]:checked')?.value || '30',
        newsletter: document.getElementById('newsletter').checked,
        fechaRegistro: new Date().toISOString()
    };
    
    // Simular envío a servidor
    setTimeout(() => {
        // Guardar en localStorage (simulado)
        localStorage.setItem('vitalai_user', JSON.stringify({
            email: userData.email,
            nombre: userData.nombre,
            edad: userData.edad,
            nivelActividad: userData.nivelActividad
        }));
        
        // Redirigir al dashboard
        window.location.href = 'dashboard.html';
    }, 1500);
    
    return false;
}

// ===== DATOS DE DEMO =====

function loadDemoData() {
    // Precargar datos de ejemplo para facilitar pruebas
    // Solo si los campos están vacíos
    setTimeout(() => {
        const nombre = document.getElementById('nombre');
        if (nombre && !nombre.value) {
            nombre.value = 'Usuario Demo';
        }
        
        const email = document.getElementById('email');
        if (email && !email.value) {
            email.value = 'usuario@demo.com';
        }
    }, 100);
}

// ===== EXPORTAR FUNCIONES =====
window.nextStep = nextStep;
window.prevStep = prevStep;
window.handleRegistro = handleRegistro;
window.togglePassword = togglePassword;