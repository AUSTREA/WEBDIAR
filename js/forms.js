document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('cotizacion-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const data = new FormData(form);
        const nombre = (data.get('nombre') || '').trim();
        const telefono = (data.get('telefono') || '').trim();
        const correo = (data.get('correo') || '').trim();
        const servicio = (data.get('servicio') || '').trim();
        const mensaje = (data.get('mensaje') || '').trim();

        // Validación básica
        if (!nombre || !telefono || !correo) {
            alert('Por favor completá tu nombre, teléfono y correo.');
            return;
        }

        // Armar mensaje para WhatsApp (cambiá el número por el real de DIAR)
        const numeroWhatsApp = '50200000000';
        const texto = `Hola DIAR, quiero solicitar una cotización:%0A` +
                      `*Nombre:* ${encodeURIComponent(nombre)}%0A` +
                      `*Teléfono:* ${encodeURIComponent(telefono)}%0A` +
                      `*Correo:* ${encodeURIComponent(correo)}%0A` +
                      `*Servicio:* ${encodeURIComponent(servicio)}%0A` +
                      `*Detalles:* ${encodeURIComponent(mensaje || 'Sin detalles adicionales')}`;

        // Abrir WhatsApp en nueva pestaña con el resumen listo para enviar
        window.open(`https://wa.me/${numeroWhatsApp}?text=${texto}`, '_blank', 'noopener');

        form.reset();
        alert('¡Listo! Se abrió WhatsApp con los datos de tu cotización.');
    });
});     