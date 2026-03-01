// actividad-fisica.js - Lógica para el módulo de actividad física

// ===== CONFIGURACIÓN =====
const ACTIVIDAD_CONFIG = {
    metaCalorias: 500,
    metaMinutos: 30,
    metaPasos: 10000,
    ejerciciosPredeterminados: [
        { nombre: 'Flexiones', duracion: '3 min', series: 3, repeticiones: 12, dificultad: 'intermediate', icono: 'fa-solid fa-dumbbell' },
        { nombre: 'Sentadillas', duracion: '4 min', series: 3, repeticiones: 15, dificultad: 'beginner', icono: 'fa-solid fa-person-walking' },
        { nombre: 'Plancha', duracion: '2 min', series: 2, repeticiones: '30 seg', dificultad: 'beginner', icono: 'fa-solid fa-child' },
        { nombre: 'Burpees', duracion: '3 min', series: 3, repeticiones: 10, dificultad: 'advanced', icono: 'fa-solid fa-heart-circle-bolt' },
        { nombre: 'Zancadas', duracion: '3 min', series: 3, repeticiones: 12, dificultad: 'intermediate', icono: 'fa-solid fa-person-walking' },
        { nombre: 'Abdominales', duracion: '4 min', series: 3, repeticiones: 20, dificultad: 'beginner', icono: 'fa-solid fa-heart' }
    ]
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar fecha actual
    updateCurrentDate();
    
    // Cargar estadísticas simuladas
    loadStats();
    
    // Cargar ejercicios de la rutina
    loadRoutineExercises();
    
    // Cargar ejercicios recomendados
    loadRecommendedExercises();
    
    // Cargar calendario semanal
    loadWeekCalendar();
    
    // Cargar historial de actividades
    loadActivityHistory();
    
    // Configurar event listeners
    setupEventListeners();
});

// ===== ACTUALIZAR FECHA =====
function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    if (!dateElement) return;
    
    const today = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    dateElement.textContent = today.toLocaleDateString('es-ES', options);
}

// ===== CARGAR ESTADÍSTICAS =====
function loadStats() {
    // Simular datos aleatorios para demostración
    const calorias = Math.floor(Math.random() * 300) + 200;
    const minutos = Math.floor(Math.random() * 20) + 15;
    const pasos = Math.floor(Math.random() * 5000) + 3000;
    const dias = Math.floor(Math.random() * 7) + 1;
    
    document.getElementById('caloriasHoy').textContent = calorias;
    document.getElementById('minutosHoy').textContent = minutos;
    document.getElementById('pasosHoy').textContent = pasos.toLocaleString();
    document.getElementById('diasConsecutivos').textContent = dias;
}

// ===== CARGAR EJERCICIOS DE LA RUTINA =====
function loadRoutineExercises() {
    const exercisesList = document.getElementById('exercisesList');
    if (!exercisesList) return;
    
    // Seleccionar 4 ejercicios aleatorios
    const selectedExercises = ACTIVIDAD_CONFIG.ejerciciosPredeterminados
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);
    
    exercisesList.innerHTML = selectedExercises.map(exercise => `
        <li>
            <i class="${exercise.icono}"></i>
            <span>${exercise.nombre}</span>
            <span class="exercise-duration">${exercise.repeticiones} reps • ${exercise.duracion}</span>
        </li>
    `).join('');
}

// ===== CARGAR EJERCICIOS RECOMENDADOS =====
function loadRecommendedExercises() {
    const container = document.getElementById('recommendedExercises');
    if (!container) return;
    
    container.innerHTML = ACTIVIDAD_CONFIG.ejerciciosPredeterminados.map(exercise => {
        const difficultyClass = `difficulty-${exercise.dificultad}`;
        const difficultyText = exercise.dificultad === 'beginner' ? 'Principiante' :
                              exercise.dificultad === 'intermediate' ? 'Intermedio' : 'Avanzado';
        
        return `
            <div class="exercise-card">
                <div class="exercise-image">
                    <i class="${exercise.icono}"></i>
                    <span class="exercise-difficulty ${difficultyClass}">${difficultyText}</span>
                </div>
                <div class="exercise-info">
                    <h4>${exercise.nombre}</h4>
                    <div class="exercise-meta">
                        <span><i class="fas fa-clock"></i> ${exercise.duracion}</span>
                        <span><i class="fas fa-redo-alt"></i> ${exercise.series} series</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ===== CARGAR CALENDARIO SEMANAL =====
function loadWeekCalendar() {
    const weekGrid = document.getElementById('weekGrid');
    if (!weekGrid) return;
    
    const today = new Date();
    const currentDay = today.getDay(); // 0 = domingo, 1 = lunes, etc.
    
    // Ajustar para que la semana empiece en lunes
    const monday = new Date(today);
    monday.setDate(today.getDate() - (currentDay === 0 ? 6 : currentDay - 1));
    
    const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const weekHTML = [];
    
    for (let i = 0; i < 7; i++) {
        const day = new Date(monday);
        day.setDate(monday.getDate() + i);
        
        const isToday = day.toDateString() === today.toDateString();
        const dayNumber = day.getDate();
        const hasActivity = Math.random() > 0.3; // Simular actividad aleatoria
        
        weekHTML.push(`
            <div class="week-day ${isToday ? 'today' : ''}">
                <div class="day-name">${days[i]}</div>
                <div class="day-number">${dayNumber}</div>
                <div class="day-activity ${hasActivity ? 'active' : ''}">
                    ${hasActivity ? '<i class="fas fa-check-circle"></i> Activo' : '<i class="fas fa-circle"></i> Descanso'}
                </div>
            </div>
        `);
    }
    
    weekGrid.innerHTML = weekHTML.join('');
}

// ===== CARGAR HISTORIAL DE ACTIVIDADES =====
function loadActivityHistory() {
    const historyList = document.getElementById('activityHistory');
    if (!historyList) return;
    
    const actividades = [
        { nombre: 'Rutina matutina', fecha: 'Hoy, 8:30 AM', duracion: '25 min', calorias: 180, completado: true },
        { nombre: 'Cardio intenso', fecha: 'Ayer, 6:00 PM', duracion: '40 min', calorias: 320, completado: true },
        { nombre: 'Yoga y estiramientos', fecha: 'Ayer, 7:00 AM', duracion: '20 min', calorias: 90, completado: true },
        { nombre: 'Entrenamiento de fuerza', fecha: 'Hace 2 días', duracion: '35 min', calorias: 250, completado: true },
        { nombre: 'Caminata', fecha: 'Hace 2 días', duracion: '45 min', calorias: 200, completado: true }
    ];
    
    historyList.innerHTML = actividades.map(act => `
        <div class="history-item">
            <div class="history-icon">
                <i class="fas fa-dumbbell"></i>
            </div>
            <div class="history-details">
                <div class="history-title">${act.nombre}</div>
                <div class="history-meta">
                    <span><i class="fas fa-clock"></i> ${act.fecha}</span>
                    <span><i class="fas fa-hourglass-half"></i> ${act.duracion}</span>
                    <span><i class="fas fa-fire"></i> ${act.calorias} cal</span>
                </div>
            </div>
            <div class="history-status status-completed">
                <i class="fas fa-check"></i> Completado
            </div>
        </div>
    `).join('');
}

// ===== CONFIGURAR EVENT LISTENERS =====
function setupEventListeners() {
    // Botón marcar como completado
    const marcarBtn = document.getElementById('marcarCompletado');
    if (marcarBtn) {
        marcarBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-check"></i> ¡Rutina completada!';
            this.style.backgroundColor = '#00C851';
            this.disabled = true;
            
            // Actualizar estadísticas
            const calorias = document.getElementById('caloriasHoy');
            const minutos = document.getElementById('minutosHoy');
            
            calorias.textContent = parseInt(calorias.textContent) + 150;
            minutos.textContent = parseInt(minutos.textContent) + 30;
            
            // Mostrar notificación (simulada)
            alert('¡Felicidades! Has completado tu rutina diaria 🎉');
        });
    }
    
    // Botón ver más tarde
    const verMasTarde = document.getElementById('verMasTarde');
    if (verMasTarde) {
        verMasTarde.addEventListener('click', function() {
            alert('Guardado para más tarde. ¡No olvides completarlo! ⏰');
        });
    }
    
    // Navegación de semana
    const prevWeek = document.getElementById('prevWeek');
    const nextWeek = document.getElementById('nextWeek');
    
    if (prevWeek) {
        prevWeek.addEventListener('click', function() {
            alert('Semana anterior (simulación)');
        });
    }
    
    if (nextWeek) {
        nextWeek.addEventListener('click', function() {
            alert('Semana siguiente (simulación)');
        });
    }
}

// ===== EXPORTAR FUNCIONES (si es necesario) =====
// No necesitamos exportar nada globalmente por ahora