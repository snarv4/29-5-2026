document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.nav-btn');
    const cards = document.querySelectorAll('.category-card');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Cambiar estado activo en los botones
            buttons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Obtener la categoría seleccionada
            const target = button.getAttribute('data-target');

            // 3. Filtrar las tarjetas con una animación simple
            cards.forEach(card => {
                if (target === 'all') {
                    card.classList.remove('hidden');
                } else {
                    if (card.id === target) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
        });
    });
});