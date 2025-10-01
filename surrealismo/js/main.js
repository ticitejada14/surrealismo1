document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.querySelector('.formulario-contacto');

    if (formulario) {
        formulario.addEventListener('submit', function(evento) {
            evento.preventDefault(); // Prevenir el envío real del formulario
            alert('¡Mensaje enviado!');
            formulario.reset();
        });
    }

    // Lógica para los modales de las obras
    const carruselItems = document.querySelectorAll('.carrusel-item[data-modal-target]');
    const modales = document.querySelectorAll('.modal');

    carruselItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = document.querySelector(item.dataset.modalTarget);
            if (target) {
                target.style.display = 'block';
            }
        });
    });

    modales.forEach(modal => {
        const cerrar = modal.querySelector('.modal-cerrar');
        if (cerrar) {
            cerrar.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        window.addEventListener('click', (evento) => {
            if (evento.target == modal) {
                modal.style.display = 'none';
            }
        });
    });
});