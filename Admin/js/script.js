/**
 * Configuración de Tailwind CSS
 * Esto permite que las clases personalizadas funcionen incluso con archivos separados.
 */
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#0ea5e9',
                danger: '#ef4444',
                success: '#10b981',
                surface: '#f8fafc',
                darkSurface: '#0f172a',
                darkCard: '#1e293b'
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            borderRadius: {
                '4xl': '2rem',
            }
        }
    }
}

/**
 * Gestión del Modo Oscuro
 */
function toggleDarkMode() {
    const htmlElement = document.documentElement;
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');

    // Alternar clase dark en el HTML
    htmlElement.classList.toggle('dark');

    // Cambiar iconos y guardar preferencia
    if (htmlElement.classList.contains('dark')) {
        if (moonIcon) moonIcon.classList.add('hidden');
        if (sunIcon) sunIcon.classList.remove('hidden');
        localStorage.setItem('theme', 'dark');
    } else {
        if (moonIcon) moonIcon.classList.remove('hidden');
        if (sunIcon) sunIcon.classList.add('hidden');
        localStorage.setItem('theme', 'light');
    }
}

/**
 * Navegación entre Módulos
 * @param {string} moduleId - El ID de la sección a mostrar
 */
function showModule(moduleId) {
    const modules = ['dashboard', 'inventory', 'orders', 'users', 'settings'];
    
    modules.forEach(m => {
        const view = document.getElementById(`view-${m}`);
        const navBtn = document.getElementById(`nav-${m}`);
        
        if (view) {
            if (m === moduleId) {
                view.classList.remove('hidden');
                view.classList.add('animate-fade-in');
            } else {
                view.classList.add('hidden');
            }
        }

        // Actualizar estado visual de los botones del menú
        if (navBtn) {
            if (m === moduleId) {
                navBtn.classList.add('active');
            } else {
                navBtn.classList.remove('active');
            }
        }
    });

    // Cerrar el sidebar automáticamente en móviles tras elegir opción
    if (window.innerWidth < 768) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.add('-translate-x-full');
    }
}

/**
 * Inicialización al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Aplicar tema guardado
    const savedTheme = localStorage.getItem('theme');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');

    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        if (sunIcon) sunIcon.classList.remove('hidden');
        if (moonIcon) moonIcon.classList.add('hidden');
    }

    // 2. Iniciar en el Dashboard
    showModule('dashboard');

    console.log("InventoryFlow System Ready");
});

/**
 * Utilidades de Interfaz
 */
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('-translate-x-full');
    }
}

// Escuchar cambios de tamaño de pantalla para resetear el sidebar
window.addEventListener('resize', () => {
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth >= 768 && sidebar) {
        sidebar.classList.remove('-translate-x-full');
    }
});

 function showModule(moduleName) {
            // 1. Ocultar todas las secciones que empiecen por view-
            const sections = document.querySelectorAll('section, div[id^="view-"]');
            sections.forEach(s => {
                if(s.id.startsWith('view-')) {
                    s.classList.add('hidden');
                }
            });

            // 2. Mostrar la sección seleccionada
            const target = document.getElementById('view-' + moduleName);
            if (target) {
                target.classList.remove('hidden');
            }

            // 3. Actualizar estado activo en los botones de navegación
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.id === 'nav-' + moduleName) {
                    item.classList.add('active');
                }
            });
        }

        function toggleDarkMode() {
            const html = document.documentElement;
            const sunIcon = document.getElementById('sun-icon');
            const moonIcon = document.getElementById('moon-icon');

            html.classList.toggle('dark');

            if (html.classList.contains('dark')) {
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
            } else {
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
            }
        }

        // Inicializar dashboard por defecto
        window.onload = () => {
            showModule('dashboard');
        };