document.addEventListener('DOMContentLoaded', () => {
    // ===== MODO OSCURO/CLARO =====
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Cargar tema guardado o default
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeToggle.textContent = '☀️';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLightMode = document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
        themeToggle.textContent = isLightMode ? '☀️' : '🌙';
    });

    // ===== FILTRADO DE CATEGORÍAS =====
    const buttons = document.querySelectorAll('.nav-btn');
    const cards = document.querySelectorAll('.category-card');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            buttons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const target = button.getAttribute('data-target');

            cards.forEach(card => {
                if (target === 'all') {
                    card.classList.remove('hidden');
                } else {
                    card.classList.toggle('hidden', card.id !== target);
                }
            });
        });
    });

    // ===== BÚSQUEDA DINÁMICA =====
    const searchBox = document.getElementById('searchBox');
    
    searchBox.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            const title = card.querySelector('h2').textContent.toLowerCase();
            
            if (text.includes(searchTerm) || searchTerm === '') {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });

    // ===== EXPANSIÓN DE DETALLES TÉCNICOS =====
    const expandBtns = document.querySelectorAll('.expand-btn');
    
    expandBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const detailsId = btn.getAttribute('data-expand') + '-details';
            const detailsElement = document.getElementById(detailsId);
            
            if (detailsElement) {
                detailsElement.classList.toggle('show');
                btn.classList.toggle('active');
                
                // Suave scroll al contenido expandido
                if (detailsElement.classList.contains('show')) {
                    setTimeout(() => {
                        detailsElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }, 100);
                }
            }
        });
    });

    // ===== ANIMACIÓN PARA TARJETAS DE EQUIPO =====
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach((card, index) => {
        card.style.animation = `slideIn 0.6s ease forwards ${index * 0.05}s`;
    });

    // ===== ANIMACIÓN DE SCROLL PARA ELEMENTOS VISIBLES =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideIn 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        observer.observe(card);
    });

    // ===== HISTORIAL DE BÚSQUEDAS RECIENTES =====
    const recentSearches = [];
    
    searchBox.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const term = searchBox.value.toLowerCase();
            if (term && !recentSearches.includes(term)) {
                recentSearches.push(term);
                if (recentSearches.length > 5) recentSearches.shift();
                localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
            }
        }
    });

    // ===== COPIAR INFORMACIÓN TÉCNICA =====
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('tech-item')) {
            const text = e.target.textContent;
            // Copiar al portapapeles (opcional)
            // navigator.clipboard.writeText(text).then(() => {
            //     console.log('Copiado al portapapeles');
            // });
        }
    });

    // ===== ATAJOS DE TECLADO =====
    document.addEventListener('keydown', (e) => {
        // ALT + S para enfoque en búsqueda
        if (e.altKey && e.key === 's') {
            e.preventDefault();
            searchBox.focus();
        }
        
        // ALT + T para cambiar tema
        if (e.altKey && e.key === 't') {
            e.preventDefault();
            themeToggle.click();
        }
    });

    // ===== SCROLL SMOOTH PARA NAVEGACIÓN =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const element = document.querySelector(href);
                if (element) {
                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ===== TOOLTIPS PARA BADGES =====
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.textContent;
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0,0,0,0.9);
                color: white;
                padding: 0.5rem 1rem;
                border-radius: 6px;
                font-size: 0.85rem;
                white-space: nowrap;
                pointer-events: none;
                z-index: 1000;
                margin-top: 0.5rem;
            `;
        });
    });

    // ===== CARGAR ANIMACIÓN CSS =====
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .tech-details {
            animation: fadeIn 0.4s ease-in;
        }
    `;
    document.head.appendChild(style);

    // ===== ESTADÍSTICAS DE PÁGINA =====
    console.log(`%c🏁 Bienvenido a MotorLab`, 'color: #06b6d4; font-size: 16px; font-weight: bold;');
    console.log(`%c${cards.length} categorías de Deporte Motor disponibles`, 'color: #8b5cf6; font-size: 12px;');
    console.log(`%cUsa ALT+S para buscar y ALT+T para cambiar tema`, 'color: #f97316; font-size: 11px;');
});