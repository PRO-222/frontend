// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');

    // Manejo del evento Click en el botón hamburguesa
    menuBtn.addEventListener('click', () => {
        // Toggle de la clase hidden del menú móvil
        mobileMenu.classList.toggle('hidden');

        // Cambia dinámicamente el icono de hamburguesa a una 'X' cuando se abre
        if (mobileMenu.classList.contains('hidden')) {
            // Icono de Hamburguesa original
            menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        } else {
            // Icono de Cerrar (X)
            menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
        }
    });

    // Cierra el menú automáticamente al hacer click en un enlace (Mejora la UX)
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        });
    });
});

// ==========================================
// LÓGICA DEL COTIZADOR INTERACTIVO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const totalCotizacionEl = document.getElementById('total-cotizacion');
    const formCotizador = document.getElementById('cotizador');

    // Validación táctica por si la sección no se carga en alguna página
    if (!totalCotizacionEl || !formCotizador) return;

    // Función para formatear el número en Guaraníes con puntos de miles (estilo PY)
    const formatearGuaranies = (numero) => {
        return '₲. ' + numero.toLocaleString('es-PY');
    };

    // Función principal para calcular el total acumulado
    const calcularTotal = () => {
        let total = 0;
        let planSeleccionado = false;

        // 1. Sumar el Plan Base seleccionado (Radio Buttons)
        const planBase = formCotizador.querySelector('input[name="plan_base"]:checked');
        if (planBase) {
            total += parseInt(planBase.getAttribute('data-precio') || 0, 10);
            planSeleccionado = true;
        }

        // 2. Sumar los Adicionales / Extras (Checkboxes marcados)
        const extras = formCotizador.querySelectorAll('input[type="checkbox"]:checked');
        extras.forEach(extra => {
            total += parseInt(extra.getAttribute('data-precio') || 0, 10);
        });

        // 3. Renderizar el resultado con las validaciones correspondientes
        if (!planSeleccionado) {
            totalCotizacionEl.textContent = 'Selecciona un plan para comenzar';
        } else {
            totalCotizacionEl.textContent = formatearGuaranies(total);
        }
    };

    // Escuchar cambios de forma eficiente usando delegación de eventos
    formCotizador.addEventListener('change', (e) => {
        if (e.target.matches('input[type="radio"]') || e.target.matches('input[type="checkbox"]')) {
            calcularTotal();
        }
    });

    // Ejecutar el cálculo inicial apenas se monta el DOM para que no arranque en cero
    calcularTotal();
});

// ==========================================
// LÓGICA DE VALIDACIÓN DEL FORMULARIO
// ==========================================
const initFormContacto = () => {
    const form = document.getElementById('form-presupuesto');
    const mensajeConfirmacion = document.getElementById('mensaje-confirmacion');
    const btnReset = document.getElementById('btn-reset-contacto');

    if (!form || !mensajeConfirmacion) return;

    // Mapeo táctico de campos y contenedores de error
    const campos = {
        nombre: { input: document.getElementById('nombre'), error: document.getElementById('err-nombre') },
        correo: { input: document.getElementById('correo'), error: document.getElementById('err-correo') },
        telefono: { input: document.getElementById('telefono'), error: document.getElementById('err-telefono') },
        plan: { input: document.getElementById('plan_interes'), error: document.getElementById('err-plan') }
    };

    // Expresión regular estándar para validación sintáctica de email
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Limpiar alertas visuales de error de forma dinámica cuando el usuario escribe
    Object.values(campos).forEach(campo => {
        campo.input.addEventListener('input', () => {
            campo.input.classList.remove('border-red-500');
            campo.error.classList.add('hidden');
        });
        if (campo.input.tagName === 'SELECT') {
            campo.input.addEventListener('change', () => {
                campo.input.classList.remove('border-red-500');
                campo.error.classList.add('hidden');
            });
        }
    });

    // Interceptar el evento Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evitamos recarga innecesaria
        
        let formularioValido = true;

        // 1. Validar Nombre
        if (campos.nombre.input.value.trim() === '') {
            campos.nombre.input.classList.add('border-red-500');
            campos.nombre.error.classList.remove('hidden');
            formularioValido = false;
        }

        // 2. Validar Correo Electrónico
        if (!regexCorreo.test(campos.correo.input.value.trim())) {
            campos.correo.input.classList.add('border-red-500');
            campos.correo.error.classList.remove('hidden');
            formularioValido = false;
        }

        // 3. Validar Teléfono
        if (campos.telefono.input.value.trim() === '') {
            campos.telefono.input.classList.add('border-red-500');
            campos.telefono.error.classList.remove('hidden');
            formularioValido = false;
        }

        // 4. Validar Selección del Plan
        if (campos.plan.input.value === '') {
            campos.plan.input.classList.add('border-red-500');
            campos.plan.error.classList.remove('hidden');
            formularioValido = false;
        }

        // Si todo pasa el control de calidad, soltamos el éxito
        if (formularioValido) {
            mensajeConfirmacion.classList.remove('hidden');
            form.reset(); // Resetea los campos limpiamente
        }
    });

    // Permitir ocultar el banner de éxito por si quiere enviar otro mensaje
    if (btnReset) {
        btnReset.addEventListener('click', () => {
            mensajeConfirmacion.classList.add('hidden');
        });
    }
};

// Asegurar ejecución segura del Script
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFormContacto);
} else {
    initFormContacto();
}