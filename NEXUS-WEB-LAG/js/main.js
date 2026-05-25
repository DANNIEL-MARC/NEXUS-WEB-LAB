const paquetes = [
    {
        id: "basico",
        nombre: "Básico",
        precio: "4,500",
        descripcion: "Ideal para negocios que inician su presencia en línea.",
        badge: "bg-secondary",
        destacado: false,
        caracteristicas: [
            "Página web con hasta 3 secciones (Inicio, Servicios, Contacto)",
            "Diseño adaptable a celular (responsive)",
            "Integración con redes sociales",
            "Formulario de contacto",
            "Dominio gratis por 1 año (según disponibilidad)",
            "Hosting básico por 1 mes",
            "Capacitación básica para administrar tu sitio"
        ]
    },
    {
        id: "normal",
        nombre: "Normal",
        precio: "8,500",
        descripcion: "El equilibrio perfecto entre funciones y precio para PyMEs en crecimiento.",
        badge: "bg-primary",
        destacado: true,
        caracteristicas: [
            "Página web con hasta 5 secciones personalizables",
            "Diseño responsive con paleta de colores a tu gusto",
            "Galería de productos o servicios",
            "Formulario de contacto + botón de WhatsApp",
            "Integración con redes sociales",
            "SEO básico (títulos y descripciones optimizadas)",
            "Dominio por 1 año + hosting por 3 meses",
            "Capacitación y soporte técnico por 1 mes"
        ]
    },
    {
        id: "premium",
        nombre: "Premium",
        precio: "15,000",
        descripcion: "Solución completa para empresas que buscan destacar y vender en línea.",
        badge: "bg-warning text-dark",
        destacado: false,
        caracteristicas: [
            "Diseño profesional con 6 o más secciones",
            "Identidad visual totalmente personalizada (logo, colores, tipografía)",
            "Optimización SEO local para aparecer en Google",
            "Integración con Google Maps",
            "Tienda en línea básica (opcional)",
            "Sistema de pagos (transferencia o plataformas digitales)",
            "Mantenimiento y soporte técnico por 3 meses",
            "Certificado de seguridad SSL",
            "Reportes de rendimiento mensual",
            "Integración con redes sociales y WhatsApp"
        ]
    }
];

function renderPaquetes() {
    const contenedor = document.getElementById("paquetes");
    if (!contenedor) return;

    contenedor.innerHTML = paquetes.map((p) => {
        const lista = p.caracteristicas
            .map((c) => `<li class="mb-2"><i class="bi bi-check-lg text-primary me-2"></i>${c}</li>`)
            .join("");

        const claseCard = p.destacado
            ? "card h-100 shadow-lg border-primary paquete-card paquete-destacado"
            : "card h-100 shadow-sm paquete-card";

        const ribbon = p.destacado
            ? '<span class="paquete-ribbon">Más popular</span>'
            : "";

        return `
        <div class="col-lg-4 col-md-6" id="${p.id}">
            <div class="${claseCard}">
                ${ribbon}
                <div class="card-header text-center bg-white border-0 pt-4 pb-0">
                    <span class="badge ${p.badge} mb-2">${p.nombre}</span>
                    <h2 class="h3 mb-0">$${p.precio} <small class="text-muted fs-6">MXN</small></h2>
                    <p class="text-muted small mt-2 px-3">${p.descripcion}</p>
                </div>
                <div class="card-body">
                    <ul class="list-unstyled small">${lista}</ul>
                </div>
                <div class="card-footer bg-white border-0 text-center pb-4">
                    <a href="contacto.html?paquete=${p.id}" class="btn ${p.destacado ? "btn-primary" : "btn-outline-primary"} w-100">
                        Solicitar ${p.nombre}
                    </a>
                </div>
            </div>
        </div>`;
    }).join("");
}

function preseleccionarPaquete() {
    const params = new URLSearchParams(window.location.search);
    const paquete = params.get("paquete");
    const select = document.getElementById("paquete");
    if (select && paquete) {
        select.value = paquete;
    }
}

const formulario = document.getElementById("formulario");

if (formulario) {
    formulario.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const mensaje = document.getElementById("mensaje");

        if (nombre === "" || correo === "") {
            mensaje.textContent = "Completa todos los campos obligatorios.";
            mensaje.className = "mt-3 fw-semibold text-danger";
        } else {
            mensaje.textContent = "¡Gracias! Recibimos tu solicitud. Te contactaremos pronto.";
            mensaje.className = "mt-3 fw-semibold text-success";
            formulario.reset();
        }
    });
}

renderPaquetes();
preseleccionarPaquete();
