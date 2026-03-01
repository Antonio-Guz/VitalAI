// dashboard-inicio.js - Lógica para la página de inicio

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🏠 Módulo de inicio cargado');
    
    // Inicializar componentes
    initUserInfo();
    initFechaActual();
    initFraseMotivacional();
    initEstadisticas();
    initRecordatorios();
});

// ===== INFORMACIÓN DEL USUARIO =====
function initUserInfo() {
    const userNameElement = document.getElementById('userNameDisplay');
    
    // Obtener usuario de localStorage
    const userData = localStorage.getItem('vitalai_user');
    
    if (userData && userNameElement) {
        try {
            const user = JSON.parse(userData);
            userNameElement.textContent = user.nombre || 'Usuario';
        } catch (e) {
            console.error('Error parsing user data:', e);
            userNameElement.textContent = 'Usuario';
        }
    } else {
        userNameElement.textContent = 'Usuario';
    }
}

// ===== FECHA ACTUAL =====
function initFechaActual() {
    const fechaElement = document.getElementById('fechaActual');
    if (!fechaElement) return;
    
    const hoy = new Date();
    const opciones = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    let fechaStr = hoy.toLocaleDateString('es-ES', opciones);
    // Capitalizar primera letra
    fechaStr = fechaStr.charAt(0).toUpperCase() + fechaStr.slice(1);
    
    fechaElement.textContent = fechaStr;
}

// ===== FRASE MOTIVACIONAL =====
function initFraseMotivacional() {
    const fraseElement = document.querySelector('#fraseMotivacional span');
    if (!fraseElement) return;
    
    const frases = [
        "El primer paso es siempre el más importante",
        "Hoy es una nueva oportunidad",
        "Pequeñas acciones, grandes resultados",
        "Confía en el proceso",
        "Tú puedes con todo",
        "Un día a la vez",
        "La constancia vence lo que la fuerza no puede"
    ];
    
    const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
    fraseElement.textContent = fraseAleatoria;
}

// ===== ESTADÍSTICAS =====
function initEstadisticas() {
    // Obtener datos guardados o usar valores por defecto
    const habitos = JSON.parse(localStorage.getItem('vitalai_habitos')) || [];
    const completadosHoy = habitos.filter(h => h.completado).length;
    const totalHabitos = habitos.length;
    
    // Actualizar elementos
    const rachaElement = document.getElementById('rachaActual');
    const habitosElement = document.getElementById('habitosHoy');
    const minutosElement = document.getElementById('minutosHoy');
    const logrosElement = document.getElementById('logrosTotal');
    
    if (rachaElement) {
        // Obtener racha de localStorage o usar aleatorio
        let racha = localStorage.getItem('vitalai_racha');
        if (!racha) {
            racha = Math.floor(Math.random() * 30) + 3;
            localStorage.setItem('vitalai_racha', racha);
        }
        rachaElement.textContent = racha;
    }
    
    if (habitosElement) {
        habitosElement.textContent = `${completadosHoy}/${totalHabitos || 5}`;
    }
    
    if (minutosElement) {
        // Minutos aleatorios entre 15 y 75
        minutosElement.textContent = Math.floor(Math.random() * 60) + 15;
    }
    
    if (logrosElement) {
        // Logros basados en racha
        const logros = Math.floor(parseInt(rachaElement?.textContent || 7) / 3) + 5;
        logrosElement.textContent = logros;
    }
}

// ===== RECORDATORIOS =====
function initRecordatorios() {
    const container = document.getElementById('recordatoriosLista');
    if (!container) return;
    
    // Recordatorios predeterminados
    const recordatorios = [
        { id: 1, texto: 'Beber agua (8 vasos)', hora: 'Cada 2 horas', completado: true },
        { id: 2, texto: 'Meditación matutina', hora: '8:00 AM', completado: false },
        { id: 3, texto: 'Rutina de ejercicio', hora: '6:00 PM', completado: false },
        { id: 4, texto: 'Lectura (20 páginas)', hora: '10:00 PM', completado: false }
    ];
    
    // Verificar si hay recordatorios guardados
    const guardados = localStorage.getItem('vitalai_recordatorios');
    const recordatoriosData = guardados ? JSON.parse(guardados) : recordatorios;
    
    container.innerHTML = recordatoriosData.map(rec => `
        <div class="recordatorio-item">
            <input type="checkbox" id="recordatorio${rec.id}" ${rec.completado ? 'checked' : ''}>
            <label for="recordatorio${rec.id}">${rec.texto}</label>
            <span class="recordatorio-hora">${rec.hora}</span>
        </div>
    `).join('');
    
    // Agregar event listeners a los checkboxes
    document.querySelectorAll('.recordatorio-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function(e) {
            const recordatorioTexto = this.nextElementSibling.textContent;
            if (this.checked) {
                mostrarNotificacion(`¡Bien hecho! Completaste: ${recordatorioTexto} 🎉`);
                
                // Actualizar progreso de hábitos
                actualizarProgresoHabitos();
            }
        });
    });
}

// ===== NOTIFICACIÓN =====
function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${mensaje}</span>
    `;
    
    // Estilos de la notificación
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
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}

// ===== ACTUALIZAR PROGRESO DE HÁBITOS =====
function actualizarProgresoHabitos() {
    const checkboxes = document.querySelectorAll('.recordatorio-item input[type="checkbox"]:checked');
    const total = document.querySelectorAll('.recordatorio-item input[type="checkbox"]').length;
    const completados = checkboxes.length;
    
    // Actualizar contador en estadísticas
    const habitosElement = document.getElementById('habitosHoy');
    if (habitosElement) {
        habitosElement.textContent = `${completados}/${total}`;
    }
    
    // Si completó todos, mostrar mensaje especial
    if (completados === total) {
        setTimeout(() => {
            mostrarNotificacion('¡Increíble! Completaste todos los hábitos del día 🌟');
        }, 500);
    }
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