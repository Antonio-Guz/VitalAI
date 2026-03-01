// perfil.js - Lógica para el módulo de perfil

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('👤 Módulo de perfil iniciado');
    
    // Cargar datos del usuario
    cargarDatosUsuario();
    
    // Configurar event listeners
    setupEventListeners();
    
    // Calcular IMC
    calcularIMC();
});

// ===== CARGAR DATOS DEL USUARIO =====
function cargarDatosUsuario() {
    const userData = localStorage.getItem('vitalai_user');
    
    if (userData) {
        try {
            const user = JSON.parse(userData);
            
            // Actualizar elementos del DOM
            document.getElementById('nombrePerfil').textContent = user.nombre || 'Usuario Ejemplo';
            document.getElementById('emailPerfil').textContent = user.email || 'usuario@email.com';
            
            // Fecha de membresía (simulada)
            const fecha = new Date();
            fecha.setMonth(fecha.getMonth() - 6); // 6 meses atrás
            document.getElementById('membresiaPerfil').textContent = 
                `Miembro desde ${fecha.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}`;
            
            // Edad (si existe)
            if (user.edad) {
                document.getElementById('edadUsuario').textContent = `${user.edad} años`;
            }
            
            // Nivel de actividad (si existe)
            if (user.nivelActividad) {
                const niveles = {
                    'sedentario': 'Sedentario (poco ejercicio)',
                    'ligero': 'Ligero (1-2 días/semana)',
                    'moderado': 'Moderado (3-4 días/semana)',
                    'activo': 'Activo (5+ días/semana)'
                };
                document.getElementById('nivelActividad').textContent = 
                    niveles[user.nivelActividad] || 'Moderado (3-4 días/semana)';
            }
            
        } catch (e) {
            console.error('Error parsing user data:', e);
            cargarDatosDemo();
        }
    } else {
        cargarDatosDemo();
    }
}

// ===== DATOS DE DEMO =====
function cargarDatosDemo() {
    document.getElementById('nombrePerfil').textContent = 'Usuario Demo';
    document.getElementById('emailPerfil').textContent = 'usuario@demo.com';
    document.getElementById('membresiaPerfil').textContent = 'Miembro desde enero 2026';
    document.getElementById('edadUsuario').textContent = '30 años';
    document.getElementById('generoUsuario').textContent = 'Masculino';
    document.getElementById('pesoUsuario').textContent = '75 kg';
    document.getElementById('alturaUsuario').textContent = '1.75 m';
    document.getElementById('nivelActividad').textContent = 'Moderado (3-4 días/semana)';
    document.getElementById('objetivoPrincipal').textContent = 'Mejorar salud general';
    document.getElementById('tiempoDisponible').textContent = '30 min/día';
    document.getElementById('deportesFavoritos').textContent = 'Caminar, Yoga, Natación';
}

// ===== CALCULAR IMC =====
function calcularIMC() {
    const pesoText = document.getElementById('pesoUsuario').textContent;
    const alturaText = document.getElementById('alturaUsuario').textContent;
    
    const peso = parseFloat(pesoText) || 75;
    const altura = parseFloat(alturaText) || 1.75;
    
    const imc = (peso / (altura * altura)).toFixed(1);
    document.getElementById('imcUsuario').textContent = imc;
}

// ===== CONFIGURAR EVENT LISTENERS =====
function setupEventListeners() {
    // Botón editar perfil
    const btnEditar = document.getElementById('btnEditarPerfil');
    const modal = document.getElementById('modalEditarPerfil');
    const closeModal = document.getElementById('closeModal');
    const cancelarModal = document.getElementById('cancelarModal');
    const form = document.getElementById('formEditarPerfil');
    
    if (btnEditar && modal) {
        btnEditar.addEventListener('click', () => {
            abrirModalEdicion();
            modal.classList.add('show');
        });
    }
    
    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }
    
    if (cancelarModal && modal) {
        cancelarModal.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
        }
    });
    
    // Guardar cambios del formulario
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            guardarCambiosPerfil();
        });
    }
    
    // Botón cambiar foto
    const btnFoto = document.getElementById('btnCambiarFoto');
    if (btnFoto) {
        btnFoto.addEventListener('click', () => {
            alert('Funcionalidad: Cambiar foto de perfil (próximamente)');
        });
    }
    
    // Botón agregar meta
    const btnMeta = document.getElementById('btnAgregarMeta');
    if (btnMeta) {
        btnMeta.addEventListener('click', () => {
            alert('Funcionalidad: Agregar nueva meta (próximamente)');
        });
    }
    
    // Botón cambiar contraseña
    const btnPassword = document.getElementById('btnCambiarContrasena');
    if (btnPassword) {
        btnPassword.addEventListener('click', () => {
            alert('Funcionalidad: Cambiar contraseña (próximamente)');
        });
    }
    
    // Botón exportar datos
    const btnExportar = document.getElementById('btnExportarDatos');
    if (btnExportar) {
        btnExportar.addEventListener('click', () => {
            alert('Funcionalidad: Exportar datos personales (próximamente)');
        });
    }
    
    // Botón eliminar cuenta
    const btnEliminar = document.getElementById('btnEliminarCuenta');
    if (btnEliminar) {
        btnEliminar.addEventListener('click', () => {
            if (confirm('¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.')) {
                alert('Cuenta eliminada (simulación)');
                localStorage.clear();
                window.location.href = '../index.html';
            }
        });
    }
    
    // Toggles de configuración
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', (e) => {
            console.log('Modo oscuro:', e.target.checked);
            localStorage.setItem('vitalai_darkmode', e.target.checked);
        });
    }
}

// ===== ABRIR MODAL CON DATOS ACTUALES =====
function abrirModalEdicion() {
    document.getElementById('editNombre').value = document.getElementById('nombrePerfil').textContent;
    document.getElementById('editEmail').value = document.getElementById('emailPerfil').textContent;
    
    const edad = parseInt(document.getElementById('edadUsuario').textContent) || 30;
    document.getElementById('editEdad').value = edad;
    
    const peso = parseFloat(document.getElementById('pesoUsuario').textContent) || 75;
    document.getElementById('editPeso').value = peso;
    
    const altura = parseFloat(document.getElementById('alturaUsuario').textContent) * 100 || 175;
    document.getElementById('editAltura').value = altura;
}

// ===== GUARDAR CAMBIOS =====
function guardarCambiosPerfil() {
    // Obtener valores del formulario
    const nombre = document.getElementById('editNombre').value;
    const email = document.getElementById('editEmail').value;
    const edad = document.getElementById('editEdad').value;
    const genero = document.getElementById('editGenero').value;
    const peso = document.getElementById('editPeso').value;
    const altura = document.getElementById('editAltura').value;
    const nivelActividad = document.getElementById('editNivelActividad').value;
    const objetivo = document.getElementById('editObjetivo').value;
    
    // Actualizar DOM
    document.getElementById('nombrePerfil').textContent = nombre;
    document.getElementById('emailPerfil').textContent = email;
    document.getElementById('edadUsuario').textContent = `${edad} años`;
    
    const generoTexto = {
        'masculino': 'Masculino',
        'femenino': 'Femenino',
        'otro': 'Otro'
    };
    document.getElementById('generoUsuario').textContent = generoTexto[genero] || 'Masculino';
    
    document.getElementById('pesoUsuario').textContent = `${peso} kg`;
    document.getElementById('alturaUsuario').textContent = `${(altura / 100).toFixed(2)} m`;
    
    const niveles = {
        'sedentario': 'Sedentario (poco ejercicio)',
        'ligero': 'Ligero (1-2 días/semana)',
        'moderado': 'Moderado (3-4 días/semana)',
        'activo': 'Activo (5+ días/semana)'
    };
    document.getElementById('nivelActividad').textContent = niveles[nivelActividad] || niveles.moderado;
    
    const objetivos = {
        'perder-peso': 'Perder peso',
        'ganar-musculo': 'Ganar músculo',
        'mejorar-salud': 'Mejorar salud general',
        'reducir-estres': 'Reducir estrés'
    };
    document.getElementById('objetivoPrincipal').textContent = objetivos[objetivo] || objetivos['mejorar-salud'];
    
    // Recalcular IMC
    calcularIMC();
    
    // Guardar en localStorage
    const userData = {
        nombre: nombre,
        email: email,
        edad: edad,
        nivelActividad: nivelActividad
    };
    localStorage.setItem('vitalai_user', JSON.stringify(userData));
    
    // Cerrar modal y mostrar notificación
    document.getElementById('modalEditarPerfil').classList.remove('show');
    mostrarNotificacion('Perfil actualizado correctamente');
}

// ===== NOTIFICACIÓN =====
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${mensaje}</span>
    `;
    
    notificacion.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, var(--accent-medium), #00C851);
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        box-shadow: var(--shadow-lg);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}

// ===== ANIMACIONES =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);