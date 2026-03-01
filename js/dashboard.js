// dashboard.js - Manejador del dashboard

// ===== CONFIGURACIÓN CORREGIDA =====
const CONFIG = {
    defaultPage: 'dashboard-inicio',
    pagesPath: '', // IMPORTANTE: Vacío porque ya estamos en la carpeta pages/
    cachePages: true
};

// Cache de páginas
const pageCache = new Map();

// Elementos del DOM
let mainContent;
let navItems;
let darkModeToggle;
let logoutBtn;

// Estado actual
let currentPage = CONFIG.defaultPage;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Dashboard iniciado');
    
    // Obtener elementos del DOM
    mainContent = document.getElementById('mainContent');
    navItems = document.querySelectorAll('.nav-item');
    darkModeToggle = document.getElementById('darkModeToggle');
    logoutBtn = document.getElementById('logoutBtn');
    
    // Verificar autenticación
    const user = checkAuth();
    if (!user) return;
    
    // Mostrar información del usuario
    updateUserInfo(user);
    
    // Configurar todo
    setupNavigation();
    setupDarkMode();
    setupLogout();
    
    // Cargar página inicial
    loadPage(CONFIG.defaultPage);
});

// ===== VERIFICACIÓN DE AUTENTICACIÓN =====
function checkAuth() {
    const user = localStorage.getItem('vitalai_user');
    
    if (!user) {
        console.log('❌ No hay usuario, redirigiendo a login');
        window.location.href = 'login.html';
        return null;
    }
    
    try {
        return JSON.parse(user);
    } catch (e) {
        console.error('❌ Error parsing user data:', e);
        window.location.href = 'login.html';
        return null;
    }
}

// ===== NAVEGACIÓN =====
function setupNavigation() {
    if (!navItems.length) {
        console.error('❌ No se encontraron items de navegación');
        return;
    }
    
    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const page = item.dataset.page;
                if (!page) {
                    console.error('❌ Item sin data-page:', item);
                    return;
                }
                
                console.log('➡️ Navegando a:', page);
                
                // Cargar página
                loadPage(page);
                
                // Actualizar UI
                setActiveNavItem(page);
                
                // Actualizar URL
                history.pushState({ page }, '', `#${page}`);
            });
        }
    });
    
    // Manejar navegación con historia
    window.addEventListener('popstate', function(e) {
        if (e.state && e.state.page) {
            loadPage(e.state.page);
            setActiveNavItem(e.state.page);
        }
    });
    
    // Verificar hash en URL
    if (window.location.hash) {
        const page = window.location.hash.substring(1);
        const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
        if (navItem) {
            setTimeout(() => {
                navItem.querySelector('.nav-link').click();
            }, 100);
        }
    }
}

// ===== CARGA DE PÁGINAS (CORREGIDO) =====
async function loadPage(pageName) {
    if (!mainContent) {
        console.error('❌ mainContent no encontrado');
        return;
    }
    
    console.log(`📂 Intentando cargar: ${pageName}.html`);
    
    // Mostrar loading
    showLoading();
    
    try {
        let html;
        // IMPORTANTE: Solo el nombre del archivo, sin "pages/"
        const pagePath = `${pageName}.html`;
        console.log(`🔍 Ruta completa: ${pagePath}`);
        
        // Verificar caché
        if (CONFIG.cachePages && pageCache.has(pageName)) {
            html = pageCache.get(pageName);
            console.log('✅ Página cargada desde caché');
        } else {
            const response = await fetch(pagePath);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            html = await response.text();
            console.log('✅ Página cargada desde servidor');
            
            if (CONFIG.cachePages) {
                pageCache.set(pageName, html);
            }
        }
        
        mainContent.innerHTML = html;
        currentPage = pageName;
        console.log(`✅ Página "${pageName}" cargada correctamente`);
        
    } catch (error) {
        console.error('❌ Error loading page:', error);
        
        // Mostrar error más descriptivo
        mainContent.innerHTML = `
            <div style="text-align: center; padding: 50px; max-width: 600px; margin: 0 auto;">
                <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: #ff6b6b; margin-bottom: 20px;"></i>
                <h2 style="color: var(--background-light); margin-bottom: 15px; font-size: 1.8rem;">
                    Error al cargar la página
                </h2>
                <p style="color: var(--accent-light); margin-bottom: 20px; background-color: var(--accent-dark); padding: 15px; border-radius: 8px;">
                    <strong>Archivo:</strong> ${pageName}.html<br>
                    <strong>Error:</strong> ${error.message}<br>
                    <strong>Ruta intentada:</strong> ${pageName}.html
                </p>
                <p style="color: var(--accent-light); margin-bottom: 30px;">
                    Verifica que el archivo <strong>${pageName}.html</strong> exista en la carpeta <strong>/pages/</strong>
                </p>
                <button onclick="location.reload()" style="padding: 12px 30px; background-color: var(--accent-medium); color: white; border: none; border-radius: 8px; font-size: 1rem; cursor: pointer;">
                    <i class="fas fa-redo"></i> Reintentar
                </button>
            </div>
        `;
    }
}

function showLoading() {
    if (!mainContent) return;
    
    mainContent.innerHTML = `
        <div class="loading">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Cargando módulo...</p>
        </div>
    `;
}

function setActiveNavItem(pageName) {
    navItems.forEach(item => {
        if (item.dataset.page === pageName) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// ===== ACTUALIZAR INFORMACIÓN DE USUARIO =====
function updateUserInfo(userData) {
    const userNameEl = document.getElementById('userName');
    const userEmailEl = document.getElementById('userEmail');
    
    if (userNameEl) {
        userNameEl.textContent = userData.nombre || 'Usuario';
    }
    
    if (userEmailEl) {
        userEmailEl.textContent = userData.email || 'usuario@email.com';
    }
}

// ===== MODO OSCURO =====
function setupDarkMode() {
    if (darkModeToggle) {
        const darkMode = localStorage.getItem('vitalai_darkmode') !== 'false';
        darkModeToggle.checked = darkMode;
        
        darkModeToggle.addEventListener('change', function(e) {
            const isDark = e.target.checked;
            localStorage.setItem('vitalai_darkmode', isDark);
        });
    }
}

// ===== CERRAR SESIÓN =====
function setupLogout() {
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            console.log('🚪 Cerrando sesión');
            
            // Eliminar datos de sesión
            localStorage.removeItem('vitalai_user');
            
            // Redirigir al index (subir un nivel)
            window.location.href = '../index.html';
        });
    }
}