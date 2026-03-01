// progreso.js - Lógica para el módulo de progreso (versión simplificada)

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('📊 Módulo de progreso iniciado');
    
    // Inicializar todos los componentes
    initResumen();
    initProgresoSemanal();
    initMetas();
    initLogros();
    initCategorias();
    
    // Configurar event listeners
    setupEventListeners();
});

// ===== RESUMEN PRINCIPAL =====
function initResumen() {
    // Simular datos
    const datos = {
        actividades: Math.floor(Math.random() * 200) + 100,
        racha: Math.floor(Math.random() * 30) + 3,
        minutos: Math.floor(Math.random() * 3000) + 1500,
        logros: Math.floor(Math.random() * 15) + 5
    };
    
    document.getElementById('totalActividades').textContent = datos.actividades;
    document.getElementById('rachaActual').innerHTML = `${datos.racha} <small>días</small>`;
    document.getElementById('minutosTotales').textContent = datos.minutos.toLocaleString();
    document.getElementById('logrosTotales').textContent = datos.logros;
}

// ===== PROGRESO SEMANAL =====
function initProgresoSemanal() {
    const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const container = document.getElementById('semanalGrid');
    
    if (!container) return;
    
    // Generar datos aleatorios para cada día
    const datosSemanales = dias.map((dia, index) => {
        const minutos = Math.floor(Math.random() * 60) + 15; // 15-75 minutos
        const porcentaje = Math.min(100, Math.floor((minutos / 60) * 100));
        return { dia, minutos, porcentaje };
    });
    
    container.innerHTML = datosSemanales.map(d => `
        <div class="dia-item">
            <div class="dia-nombre">${d.dia}</div>
            <div class="dia-valor">${d.minutos} min</div>
            <div class="dia-barra">
                <div class="dia-barra-fill" style="width: ${d.porcentaje}%;"></div>
            </div>
        </div>
    `).join('');
}

// ===== METAS =====
function initMetas() {
    const metas = [
        {
            nombre: 'Ejercicio diario',
            tipo: 'semanal',
            actual: 5,
            meta: 7,
            deadline: 'Esta semana',
            icono: 'fa-dumbbell'
        },
        {
            nombre: 'Minutos activos',
            tipo: 'mensual',
            actual: 420,
            meta: 600,
            deadline: 'Fin de mes',
            icono: 'fa-clock'
        },
        {
            nombre: 'Meditación',
            tipo: 'semanal',
            actual: 3,
            meta: 5,
            deadline: 'Esta semana',
            icono: 'fa-brain'
        },
        {
            nombre: 'Pasos diarios',
            tipo: 'mensual',
            actual: 8500,
            meta: 10000,
            deadline: '30 días',
            icono: 'fa-shoe-prints'
        }
    ];
    
    const container = document.getElementById('metasGrid');
    if (!container) return;
    
    container.innerHTML = metas.map(meta => {
        const progreso = Math.min(100, Math.floor((meta.actual / meta.meta) * 100));
        
        return `
            <div class="meta-card">
                <div class="meta-header">
                    <span class="meta-nombre">
                        <i class="fas ${meta.icono}" style="color: var(--accent-medium); margin-right: 8px;"></i>
                        ${meta.nombre}
                    </span>
                    <span class="meta-badge ${meta.tipo}">${meta.tipo}</span>
                </div>
                <div class="meta-progresso">
                    <div class="meta-progresso-header">
                        <span>${meta.actual.toLocaleString()} / ${meta.meta.toLocaleString()}</span>
                        <span>${progreso}%</span>
                    </div>
                    <div class="meta-progresso-barra">
                        <div class="meta-progresso-fill" style="width: ${progreso}%;"></div>
                    </div>
                </div>
                <div class="meta-footer">
                    <span><i class="fas fa-clock"></i> ${meta.deadline}</span>
                    <span><i class="fas fa-flag-checkered"></i> Meta: ${meta.meta.toLocaleString()}</span>
                </div>
            </div>
        `;
    }).join('');
}

// ===== LOGROS =====
function initLogros() {
    const logros = [
        { nombre: 'Primera semana completa', fecha: 'Hace 2 días', icono: 'fa-calendar-check' },
        { nombre: '1000 minutos activos', fecha: 'Hace 1 semana', icono: 'fa-clock' },
        { nombre: 'Racha de 7 días', fecha: 'Hace 2 semanas', icono: 'fa-fire' },
        { nombre: 'Meta mensual cumplida', fecha: 'Hace 3 semanas', icono: 'fa-trophy' },
        { nombre: '5 días de meditación', fecha: 'Hace 1 mes', icono: 'fa-brain' },
        { nombre: 'Primer logro', fecha: 'Hace 2 meses', icono: 'fa-star' }
    ];
    
    const container = document.getElementById('logrosGrid');
    if (!container) return;
    
    container.innerHTML = logros.map(logro => `
        <div class="logro-item">
            <div class="logro-icon">
                <i class="fas ${logro.icono}"></i>
            </div>
            <div class="logro-info">
                <div class="logro-nombre">${logro.nombre}</div>
                <div class="logro-fecha">
                    <i class="fas fa-calendar-alt"></i>
                    ${logro.fecha}
                </div>
            </div>
        </div>
    `).join('');
}

// ===== CATEGORÍAS =====
function initCategorias() {
    const categorias = [
        { nombre: 'Cardio', icono: 'fa-heart-pulse', color: '#4A5C6A', minutos: 1250, porcentaje: 45 },
        { nombre: 'Fuerza', icono: 'fa-dumbbell', color: '#00C851', minutos: 850, porcentaje: 30 },
        { nombre: 'Flexibilidad', icono: 'fa-person-walking', color: '#ffbb33', minutos: 420, porcentaje: 15 },
        { nombre: 'Descanso', icono: 'fa-bed', color: '#9BA8AB', minutos: 280, porcentaje: 10 }
    ];
    
    const container = document.getElementById('categoriasGrid');
    if (!container) return;
    
    container.innerHTML = categorias.map(cat => `
        <div class="categoria-item">
            <div class="categoria-header">
                <span class="categoria-nombre">
                    <i class="fas ${cat.icono}"></i>
                    ${cat.nombre}
                </span>
                <span class="categoria-porcentaje">${cat.porcentaje}%</span>
            </div>
            <div class="categoria-barra">
                <div class="categoria-barra-fill" style="width: ${cat.porcentaje}%; background: ${cat.color};"></div>
            </div>
            <div class="categoria-stats">
                <span><i class="fas fa-clock"></i> ${cat.minutos} min</span>
                <span><i class="fas fa-fire"></i> ${Math.floor(cat.minutos * 8)} cal</span>
            </div>
        </div>
    `).join('');
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Selector de período
    const periodoSelector = document.getElementById('periodoSelector');
    if (periodoSelector) {
        periodoSelector.addEventListener('change', function(e) {
            console.log('Período cambiado a:', e.target.value);
            
            // Simular cambio de datos
            const periodos = {
                semana: 'Esta semana',
                mes: 'Este mes',
                trimestre: 'Este trimestre'
            };
            
            // Actualizar títulos o datos según el período
            document.querySelector('.semanal-section h3').innerHTML = 
                `<i class="fas fa-chart-simple"></i> Progreso - ${periodos[e.target.value]}`;
            
            // Opcional: recargar datos
            initProgresoSemanal();
        });
    }
    
    // Botón nueva meta
    const nuevaMetaBtn = document.getElementById('nuevaMetaBtn');
    if (nuevaMetaBtn) {
        nuevaMetaBtn.addEventListener('click', function() {
            alert('Funcionalidad: Crear nueva meta (próximamente)');
        });
    }
}

// ===== FUNCIÓN PARA ACTUALIZAR DATOS (futura integración) =====
function actualizarDatos(periodo) {
    console.log('Actualizando datos para:', periodo);
    // Aquí iría la lógica para obtener datos reales
}

// ===== EXPORTAR FUNCIONES =====
window.actualizarDatos = actualizarDatos;