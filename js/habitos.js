// habitos.js - Gestión de hábitos

// ===== CONFIGURACIÓN =====
let habitos = [];
let filtroActual = 'todos';
let rachaActual = 5; // Simulado

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    // Cargar hábitos guardados o usar datos de ejemplo
    cargarHabitosIniciales();
    
    // Renderizar lista
    renderizarHabitos();
    
    // Actualizar progreso
    actualizarProgreso();
    
    // Configurar event listeners
    setupEventListeners();
});

// ===== DATOS DE EJEMPLO =====
function cargarHabitosIniciales() {
    const guardados = localStorage.getItem('vitalai_habitos');
    
    if (guardados) {
        habitos = JSON.parse(guardados);
    } else {
        // Datos de ejemplo
        habitos = [
            {
                id: 1,
                nombre: 'Tomar agua',
                descripcion: 'Beber 8 vasos de agua durante el día',
                frecuencia: 'diario',
                hora: '09:00',
                dias: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                completado: false,
                recordatorio: true
            },
            {
                id: 2,
                nombre: 'Meditar',
                descripcion: '10 minutos de meditación mindfulness',
                frecuencia: 'diario',
                hora: '07:00',
                dias: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'],
                completado: true,
                recordatorio: true
            },
            {
                id: 3,
                nombre: 'Leer',
                descripcion: 'Leer 20 páginas de un libro',
                frecuencia: 'diario',
                hora: '22:00',
                dias: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Dom'],
                completado: false,
                recordatorio: true
            },
            {
                id: 4,
                nombre: 'Ejercicio',
                descripcion: '30 minutos de actividad física',
                frecuencia: 'diario',
                hora: '18:00',
                dias: ['Lun', 'Mié', 'Vie'],
                completado: true,
                recordatorio: true
            }
        ];
    }
}

// ===== RENDERIZAR HÁBITOS =====
function renderizarHabitos() {
    const container = document.getElementById('habitosList');
    if (!container) return;
    
    // Filtrar hábitos según filtro actual
    let habitosFiltrados = habitos;
    
    if (filtroActual === 'pendientes') {
        habitosFiltrados = habitos.filter(h => !h.completado);
    } else if (filtroActual === 'completados') {
        habitosFiltrados = habitos.filter(h => h.completado);
    }
    
    if (habitosFiltrados.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <h3>No hay hábitos ${filtroActual !== 'todos' ? filtroActual : ''}</h3>
                <p>Comienza creando tu primer hábito</p>
                <button class="btn-primary" onclick="document.getElementById('btnNuevoHabito').click()">
                    <i class="fas fa-plus"></i> Crear hábito
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = habitosFiltrados.map(habito => `
        <div class="habito-item" data-id="${habito.id}">
            <button class="habito-check ${habito.completado ? 'completado' : ''}" onclick="toggleHabito(${habito.id})">
                ${habito.completado ? '<i class="fas fa-check"></i>' : ''}
            </button>
            
            <div class="habito-info">
                <div class="habito-nombre">
                    ${habito.nombre}
                    ${habito.recordatorio ? '<i class="fas fa-bell" style="color: var(--accent-medium); font-size: 0.8rem;"></i>' : ''}
                </div>
                ${habito.descripcion ? `<div class="habito-descripcion">${habito.descripcion}</div>` : ''}
                <div class="habito-meta">
                    <span><i class="fas fa-clock"></i> ${habito.hora}</span>
                    <span><i class="fas fa-calendar-alt"></i> ${habito.frecuencia}</span>
                </div>
                <div class="habito-dias">
                    ${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((dia, index) => `
                        <span class="dia-indicador ${habito.dias.includes(['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'][index]) ? 'activo' : ''}">
                            ${dia}
                        </span>
                    `).join('')}
                </div>
            </div>
            
            <div class="habito-actions">
                <button class="habito-btn editar" onclick="editarHabito(${habito.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="habito-btn eliminar" onclick="eliminarHabito(${habito.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// ===== ACTUALIZAR PROGRESO =====
function actualizarProgreso() {
    const total = habitos.length;
    const completados = habitos.filter(h => h.completado).length;
    const porcentaje = total > 0 ? Math.round((completados / total) * 100) : 0;
    
    document.getElementById('progresoPorcentaje').textContent = `${porcentaje}%`;
    document.getElementById('progresoFill').style.width = `${porcentaje}%`;
    document.getElementById('habitosCompletados').textContent = completados;
    document.getElementById('totalHabitos').textContent = total;
    document.getElementById('rachaActual').textContent = rachaActual;
    
    // Guardar en localStorage
    localStorage.setItem('vitalai_habitos', JSON.stringify(habitos));
}

// ===== TOGGLE HÁBITO =====
function toggleHabito(id) {
    const habito = habitos.find(h => h.id === id);
    if (habito) {
        habito.completado = !habito.completado;
        
        // Si completó todos los hábitos del día, aumentar racha
        const todosCompletados = habitos.every(h => h.completado);
        if (todosCompletados) {
            rachaActual++;
        }
        
        renderizarHabitos();
        actualizarProgreso();
    }
}

// ===== EDITAR HÁBITO =====
function editarHabito(id) {
    const habito = habitos.find(h => h.id === id);
    if (!habito) return;
    
    // Aquí iría la lógica para abrir modal de edición
    alert(`Editar hábito: ${habito.nombre} (funcionalidad en desarrollo)`);
}

// ===== ELIMINAR HÁBITO =====
function eliminarHabito(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este hábito?')) {
        habitos = habitos.filter(h => h.id !== id);
        renderizarHabitos();
        actualizarProgreso();
    }
}

// ===== CONFIGURAR EVENT LISTENERS =====
function setupEventListeners() {
    // Botón nuevo hábito
    const btnNuevo = document.getElementById('btnNuevoHabito');
    const modal = document.getElementById('modalNuevoHabito');
    const closeModal = document.getElementById('closeModal');
    const cancelar = document.getElementById('cancelarModal');
    const form = document.getElementById('formNuevoHabito');
    
    if (btnNuevo && modal) {
        btnNuevo.addEventListener('click', () => {
            modal.classList.add('show');
        });
    }
    
    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }
    
    if (cancelar && modal) {
        cancelar.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
        }
    });
    
    // Formulario nuevo hábito
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nuevoHabito = {
                id: Date.now(),
                nombre: document.getElementById('habitoNombre').value,
                descripcion: document.getElementById('habitoDescripcion').value,
                frecuencia: document.getElementById('habitoFrecuencia').value,
                hora: document.getElementById('habitoHora').value,
                dias: Array.from(document.querySelectorAll('input[name="dias"]:checked')).map(cb => {
                    const valores = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
                    return valores[Array.from(document.querySelectorAll('input[name="dias"]')).indexOf(cb)];
                }),
                completado: false,
                recordatorio: document.getElementById('habitoRecordatorio').checked
            };
            
            habitos.push(nuevoHabito);
            renderizarHabitos();
            actualizarProgreso();
            
            modal.classList.remove('show');
            form.reset();
        });
    }
    
    // Filtros
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            filtroActual = this.dataset.filtro;
            renderizarHabitos();
        });
    });
}

// ===== EXPORTAR FUNCIONES GLOBALES =====
window.toggleHabito = toggleHabito;
window.editarHabito = editarHabito;
window.eliminarHabito = eliminarHabito;