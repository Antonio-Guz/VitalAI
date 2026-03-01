// bienestar-emocional.js - Lógica para el módulo de bienestar emocional

// ===== CONFIGURACIÓN =====
let estadoAnimoActual = null;
let playerInterval = null;
let playerTime = 300; // 5 minutos en segundos
let isPlaying = false;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🧘 Módulo de bienestar emocional iniciado');
    
    // Inicializar todos los componentes
    initFraseMotivacional();
    initEstadoAnimo();
    initMeditaciones();
    initRespiracion();
    initGraficoAnimo();
    initRecursos();
    initAfirmaciones();
    
    // Configurar event listeners
    setupEventListeners();
});

// ===== FRASE MOTIVACIONAL =====
function initFraseMotivacional() {
    const frases = [
        "La paz viene de adentro. No la busques afuera.",
        "Hoy es un buen día para tener un buen día.",
        "Respira. Suelta. Sigue adelante.",
        "Eres más fuerte de lo que crees.",
        "El autocuidado no es egoísmo, es supervivencia.",
        "Tu mente es tu hogar, mantenla en orden.",
        "Pequeños pasos cada día crean grandes cambios."
    ];
    
    const fraseElement = document.querySelector('#fraseMotivacional span');
    if (fraseElement) {
        const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
        fraseElement.textContent = fraseAleatoria;
    }
}

// ===== ESTADO DE ÁNIMO =====
function initEstadoAnimo() {
    const animoBtns = document.querySelectorAll('.animo-btn');
    
    animoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover selección anterior
            animoBtns.forEach(b => b.classList.remove('selected'));
            
            // Agregar selección actual
            this.classList.add('selected');
            estadoAnimoActual = this.dataset.animo;
            
            console.log('Estado de ánimo registrado:', estadoAnimoActual);
            
            // Mostrar mensaje de agradecimiento
            mostrarNotificacion('¡Gracias por compartir cómo te sientes! 🌟');
            
            // Aquí se podría guardar en localStorage
            guardarEstadoAnimo(estadoAnimoActual);
        });
    });
}

function guardarEstadoAnimo(animo) {
    let historial = JSON.parse(localStorage.getItem('vitalai_estado_animo')) || [];
    historial.push({
        fecha: new Date().toISOString(),
        animo: animo
    });
    localStorage.setItem('vitalai_estado_animo', JSON.stringify(historial));
}

function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--accent-medium);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        box-shadow: var(--shadow-lg);
        animation: slideIn 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(notificacion);
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}

// ===== MEDITACIONES =====
function initMeditaciones() {
    const meditaciones = [
        { nombre: 'Meditación para empezar el día', duracion: '5 min', icono: 'fa-sun', desc: 'Energía y claridad mental' },
        { nombre: 'Reducción de estrés', duracion: '10 min', icono: 'fa-peace', desc: 'Técnicas de relajación' },
        { nombre: 'Dormir profundamente', duracion: '15 min', icono: 'fa-moon', desc: 'Para un descanso reparador' },
        { nombre: 'Auto-compasión', duracion: '8 min', icono: 'fa-heart', desc: 'Conéctate contigo mismo' }
    ];
    
    const container = document.getElementById('meditacionLista');
    
    container.innerHTML = meditaciones.map(med => `
        <div class="meditacion-item" data-meditacion="${med.nombre}">
            <div class="meditacion-icon">
                <i class="fas ${med.icono}"></i>
            </div>
            <div class="meditacion-info">
                <h4>${med.nombre}</h4>
                <p>${med.desc}</p>
            </div>
            <div class="meditacion-duracion">
                <i class="fas fa-clock"></i>
                <span>${med.duracion}</span>
            </div>
        </div>
    `).join('');
    
    // Agregar event listeners a los items
    document.querySelectorAll('.meditacion-item').forEach(item => {
        item.addEventListener('click', function() {
            const meditacion = this.dataset.meditacion;
            abrirModalMeditacion(meditacion);
        });
    });
}

function abrirModalMeditacion(meditacion) {
    const modal = document.getElementById('modalMeditacion');
    const titulo = document.getElementById('modalMeditacionTitulo');
    
    titulo.textContent = meditacion;
    modal.classList.add('show');
    
    // Inicializar el player
    resetPlayer();
    initWaveCanvas();
}

function initWaveCanvas() {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    const ctx = canvas.getContext('2d');
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#4A5C6A';
        
        const barCount = 50;
        const barWidth = (canvas.width - (barCount - 1) * 2) / barCount;
        
        for (let i = 0; i < barCount; i++) {
            const height = isPlaying ? 
                Math.random() * canvas.height * 0.8 + canvas.height * 0.1 : 
                canvas.height * 0.3;
            
            ctx.fillStyle = isPlaying ? '#00C851' : '#4A5C6A';
            ctx.fillRect(
                i * (barWidth + 2),
                (canvas.height - height) / 2,
                barWidth,
                height
            );
        }
        
        requestAnimationFrame(draw);
    }
    
    draw();
}

function resetPlayer() {
    playerTime = 300;
    isPlaying = false;
    document.getElementById('playPauseBtn').innerHTML = '<i class="fas fa-play"></i>';
    document.getElementById('playerTimer').textContent = formatTime(playerTime);
    
    if (playerInterval) {
        clearInterval(playerInterval);
        playerInterval = null;
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// ===== EJERCICIOS DE RESPIRACIÓN =====
function initRespiracion() {
    const ejercicios = [
        { nombre: 'Respiración 4-7-8', duracion: '5 min', desc: 'Relajación profunda' },
        { nombre: 'Respiración cuadrada', duracion: '5 min', desc: 'Equilibrio y enfoque' },
        { nombre: 'Respiración alterna', duracion: '3 min', desc: 'Armonización cerebral' }
    ];
    
    const container = document.getElementById('respiracionLista');
    
    container.innerHTML = ejercicios.map(ej => `
        <div class="respiracion-item">
            <div class="respiracion-icon">
                <i class="fas fa-lungs"></i>
            </div>
            <div class="respiracion-info">
                <h4>${ej.nombre}</h4>
                <p>${ej.desc} • ${ej.duracion}</p>
            </div>
        </div>
    `).join('');
}

// ===== GRÁFICO DE ESTADO DE ÁNIMO =====
function initGraficoAnimo() {
    const ctx = document.getElementById('estadoAnimoChart').getContext('2d');
    
    const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const valores = [4, 3, 4, 5, 3, 4, 5]; // Escala 1-5
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: dias,
            datasets: [{
                label: 'Estado de ánimo',
                data: valores,
                borderColor: '#4A5C6A',
                backgroundColor: 'rgba(74, 92, 106, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    min: 1,
                    max: 5,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#9BA8AB',
                        stepSize: 1,
                        callback: function(value) {
                            const labels = ['', '😔', '😐', '🙂', '😊', '🤗'];
                            return labels[value] || value;
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#9BA8AB'
                    }
                }
            }
        }
    });
    
    // Estadísticas de seguimiento
    const stats = document.getElementById('seguimientoStats');
    stats.innerHTML = `
        <div class="stat-item">
            <span class="stat-valor">😊</span>
            <span class="stat-label">Humor promedio</span>
        </div>
        <div class="stat-item">
            <span class="stat-valor">7</span>
            <span class="stat-label">Días registrados</span>
        </div>
        <div class="stat-item">
            <span class="stat-valor">↑ 2</span>
            <span class="stat-label">Mejoría</span>
        </div>
    `;
}

// ===== RECURSOS =====
function initRecursos() {
    const recursos = [
        { nombre: 'Podcast de mindfulness', tipo: 'Audio', icono: 'fa-podcast' },
        { nombre: 'Guía de autoayuda', tipo: 'PDF', icono: 'fa-file-pdf' },
        { nombre: 'Videos de yoga', tipo: 'Video', icono: 'fa-video' },
        { nombre: 'Artículos científicos', tipo: 'Lectura', icono: 'fa-newspaper' }
    ];
    
    const container = document.getElementById('recursosGrid');
    
    container.innerHTML = recursos.map(rec => `
        <div class="recurso-card">
            <div class="recurso-icon">
                <i class="fas ${rec.icono}"></i>
            </div>
            <div class="recurso-info">
                <h4>${rec.nombre}</h4>
                <p>${rec.tipo} • Recomendado</p>
            </div>
        </div>
    `).join('');
}

// ===== AFIRMACIONES =====
function initAfirmaciones() {
    const afirmaciones = [
        "Soy capaz de manejar cualquier desafío que se presente hoy.",
        "Merezco amor, paz y felicidad en mi vida.",
        "Confío en mi proceso y en mi crecimiento personal.",
        "Cada respiro me llena de energía positiva.",
        "Hoy elijo ser feliz y agradecido.",
        "Mi mente está en calma, mi corazón en paz.",
        "Soy suficiente, tal como soy.",
        "El cambio es parte de la vida, lo acepto y crezco.",
        "Mis pensamientos crean mi realidad, elijo pensamientos positivos.",
        "Estoy exactamente donde necesito estar."
    ];
    
    const textoAfirmacion = document.getElementById('afirmacionTexto');
    let indiceActual = 0;
    
    function cambiarAfirmacion() {
        indiceActual = (indiceActual + 1) % afirmaciones.length;
        textoAfirmacion.style.opacity = '0';
        
        setTimeout(() => {
            textoAfirmacion.textContent = afirmaciones[indiceActual];
            textoAfirmacion.style.opacity = '1';
        }, 200);
    }
    
    // Botón de nueva afirmación
    const nuevaAfirmacionBtn = document.getElementById('nuevaAfirmacionBtn');
    if (nuevaAfirmacionBtn) {
        nuevaAfirmacionBtn.addEventListener('click', cambiarAfirmacion);
    }
    
    // Cambiar cada 10 segundos automáticamente
    setInterval(cambiarAfirmacion, 10000);
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Modal de meditación
    const modal = document.getElementById('modalMeditacion');
    const closeBtn = document.getElementById('closeMeditacionModal');
    
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
            resetPlayer();
        });
    }
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
            resetPlayer();
        }
    });
    
    // Player de meditación
    const playPauseBtn = document.getElementById('playPauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const timerDisplay = document.getElementById('playerTimer');
    
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function() {
            isPlaying = !isPlaying;
            
            if (isPlaying) {
                this.innerHTML = '<i class="fas fa-pause"></i>';
                playerInterval = setInterval(() => {
                    if (playerTime > 0) {
                        playerTime--;
                        timerDisplay.textContent = formatTime(playerTime);
                    } else {
                        // Terminó la meditación
                        clearInterval(playerInterval);
                        playerInterval = null;
                        isPlaying = false;
                        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                        mostrarNotificacion('¡Meditación completada! 🧘');
                    }
                }, 1000);
            } else {
                this.innerHTML = '<i class="fas fa-play"></i>';
                if (playerInterval) {
                    clearInterval(playerInterval);
                    playerInterval = null;
                }
            }
        });
    }
    
    if (stopBtn) {
        stopBtn.addEventListener('click', function() {
            resetPlayer();
        });
    }
}

// ===== EXPORTAR FUNCIONES =====
window.abrirModalMeditacion = abrirModalMeditacion;