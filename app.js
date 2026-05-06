/* ============================================================
   MillesVC Custom Store — app.js
   Funcionalidades: Navbar, Filtros, Formularios WhatsApp,
   Animaciones, Scroll, Menú Mobile
   ============================================================ */

// ============================================================
// CONFIGURACIÓN — Editar aquí fácilmente
// ============================================================

const CONFIG = {
  // ⬇️ Cambia este número por el tuyo (569 + 8 dígitos)
  WHATSAPP_NUMBER: "56912345678",

  // ⬇️ Mensajes por defecto
  MSG_GENERAL: "Hola, quiero información sobre MillesVC Custom Store.",
  MSG_NEGOCIO: "Hola, quiero una tienda web como MillesVC Custom Store para mi negocio de ropa.",
  MSG_TIENDA:  "Hola, quiero más información para pedir mi tienda web como MillesVC Custom Store.",
};

// ============================================================
// UTILIDADES
// ============================================================

/**
 * Genera URL de WhatsApp con mensaje codificado
 * @param {string} message - El mensaje a enviar
 * @returns {string} URL de WhatsApp
 */
function buildWhatsAppURL(message) {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encoded}`;
}

/**
 * Abre WhatsApp con el mensaje dado
 * @param {string} message
 */
function openWhatsApp(message) {
  window.open(buildWhatsAppURL(message), "_blank");
}

/**
 * Obtiene valor del radio seleccionado
 * @param {string} name - Nombre del radio group
 */
function getRadioValue(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : "";
}

/**
 * Marca un campo como error
 * @param {HTMLElement} el - El input/select/textarea
 */
function setError(el) {
  el.closest(".form-group")?.classList.add("error");
}

/**
 * Limpia errores de un campo
 * @param {HTMLElement} el
 */
function clearError(el) {
  el.closest(".form-group")?.classList.remove("error");
}

/**
 * Valida que un campo no esté vacío
 * @param {HTMLElement} el
 * @returns {boolean}
 */
function validateField(el) {
  if (!el.value.trim()) {
    setError(el);
    return false;
  }
  clearError(el);
  return true;
}

// ============================================================
// NAVBAR — Scroll + Mobile
// ============================================================

const navbar    = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

// Efecto blur al hacer scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Menú hamburguesa
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
  document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
});

// Cerrar menú al hacer click en un link
navLinks.querySelectorAll(".nav-link, .btn-whatsapp-nav").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
    document.body.style.overflow = "";
  });
});

// Scroll suave para hash links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ============================================================
// BOTONES WHATSAPP — General y negocios
// ============================================================

// Botón navbar
document.getElementById("btnNavWhatsapp")?.addEventListener("click", (e) => {
  e.preventDefault();
  openWhatsApp(CONFIG.MSG_GENERAL);
});

// Botón WhatsApp flotante
document.getElementById("whatsappFloat")?.addEventListener("click", (e) => {
  e.preventDefault();
  openWhatsApp(CONFIG.MSG_GENERAL);
});

// Botón sección Para Negocios
document.getElementById("btnBusiness")?.addEventListener("click", (e) => {
  e.preventDefault();
  openWhatsApp(CONFIG.MSG_NEGOCIO);
});

// Botón CTA final — Pedir tienda
document.getElementById("btnCtaStore")?.addEventListener("click", (e) => {
  e.preventDefault();
  openWhatsApp(CONFIG.MSG_TIENDA);
});

// ============================================================
// BOTONES "PEDIR" DEL CATÁLOGO
// ============================================================

document.querySelectorAll(".catalog-order").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const product = btn.dataset.product || "Producto";
    const price   = btn.dataset.price || "";
    const msg = `Hola, quiero pedir el siguiente producto de MillesVC Custom Store:

📦 Producto: ${product}
💰 Precio: ${price}

¿Podrían darme más información? Gracias.`;
    openWhatsApp(msg);
  });
});

// ============================================================
// FILTROS DEL CATÁLOGO
// ============================================================

const filterBtns  = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll("#productsGrid .product-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Actualizar botón activo
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    productCards.forEach(card => {
      if (filter === "all" || card.dataset.category === filter) {
        card.classList.remove("hidden");
        // Re-animar al mostrar
        card.classList.remove("visible");
        setTimeout(() => card.classList.add("visible"), 50);
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// ============================================================
// FORMULARIO DE PERSONALIZACIÓN → WhatsApp
// ============================================================

const customizerForm = document.getElementById("customizerForm");

customizerForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name     = document.getElementById("custName");
  const garment  = document.getElementById("custGarment");
  const size     = document.getElementById("custSize");
  const color    = document.getElementById("custColor");
  const custType = getRadioValue("custType");
  const text     = document.getElementById("custText");
  const comments = document.getElementById("custComments");

  // Validación básica
  let valid = true;
  [name, garment, size, color].forEach(field => {
    if (!validateField(field)) valid = false;
    else clearError(field);
  });

  if (!valid) {
    // Scroll hacia el primer error
    customizerForm.querySelector(".error input, .error select")?.scrollIntoView({
      behavior: "smooth", block: "center"
    });
    return;
  }

  // Construir mensaje WhatsApp
  const msg =
`Hola, quiero cotizar una prenda personalizada en MillesVC Custom Store.

👤 Nombre: ${name.value.trim()}
👕 Tipo de prenda: ${garment.value}
📏 Talla: ${size.value}
🎨 Color: ${color.value.trim()}
✨ Personalización: ${custType}
✍️ Texto/Logo: ${text.value.trim() || "Sin texto específico"}
💬 Comentarios: ${comments.value.trim() || "Sin comentarios adicionales"}

¿Podrían cotizarme? Gracias.`;

  openWhatsApp(msg);
  customizerForm.reset();
});

// Limpiar errores al escribir
customizerForm?.querySelectorAll("input, select, textarea").forEach(field => {
  field.addEventListener("input", () => clearError(field));
});

// ============================================================
// FORMULARIO DE AGENDA → WhatsApp
// ============================================================

const agendaForm = document.getElementById("agendaForm");

agendaForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name    = document.getElementById("agendaName");
  const service = document.getElementById("agendaService");
  const date    = document.getElementById("agendaDate");
  const time    = document.getElementById("agendaTime");
  const comment = document.getElementById("agendaComment");

  // Validación
  let valid = true;
  [name, service, date, time].forEach(field => {
    if (!validateField(field)) valid = false;
    else clearError(field);
  });

  if (!valid) {
    agendaForm.querySelector(".error input, .error select")?.scrollIntoView({
      behavior: "smooth", block: "center"
    });
    return;
  }

  // Formatear fecha legible
  const dateObj = new Date(date.value + "T12:00:00");
  const dateStr = dateObj.toLocaleDateString("es-CL", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });

  // Construir mensaje WhatsApp
  const msg =
`Hola, quiero agendar una consulta en MillesVC Custom Store.

👤 Nombre: ${name.value.trim()}
📋 Servicio: ${service.value}
📅 Fecha: ${dateStr}
🕐 Hora: ${time.value}
💬 Comentario: ${comment.value.trim() || "Sin comentarios"}

¿Pueden confirmarme la disponibilidad? Gracias.`;

  openWhatsApp(msg);
  agendaForm.reset();
});

// Limpiar errores al interactuar
agendaForm?.querySelectorAll("input, select, textarea").forEach(field => {
  field.addEventListener("input", () => clearError(field));
});

// ============================================================
// ANIMACIONES DE SCROLL — IntersectionObserver
// ============================================================

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay basado en posición en el grupo
        const siblings = entry.target.parentElement?.querySelectorAll(".reveal");
        let delay = 0;
        if (siblings) {
          siblings.forEach((sib, index) => {
            if (sib === entry.target) delay = index * 100;
          });
        }
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, Math.min(delay, 400)); // máximo 400ms de delay
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
);

// Observar todos los elementos con clase reveal
document.querySelectorAll(".reveal").forEach(el => {
  revealObserver.observe(el);
});

// ============================================================
// FECHA MÍNIMA EN EL FORMULARIO DE AGENDA
// ============================================================

const agendaDateInput = document.getElementById("agendaDate");
if (agendaDateInput) {
  const today = new Date();
  const yyyy  = today.getFullYear();
  const mm    = String(today.getMonth() + 1).padStart(2, "0");
  const dd    = String(today.getDate()).padStart(2, "0");
  agendaDateInput.min = `${yyyy}-${mm}-${dd}`;
}

// ============================================================
// BOTONES "PERSONALIZAR" DEL CATÁLOGO → Sección personalizar
// ============================================================

// (Los links ya apuntan a #personalizar con scroll suave)
// Aquí además pre-seleccionamos la prenda si se puede
document.querySelectorAll(".btn-card-sec, .btn-overlay").forEach(btn => {
  btn.addEventListener("click", () => {
    // Pequeño delay para que el scroll llegue y luego focus
    setTimeout(() => {
      document.getElementById("custGarment")?.focus();
    }, 700);
  });
});

// ============================================================
// INICIALIZAR
// ============================================================

// Hacer visible el hero inmediatamente con pequeño delay
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    document.querySelectorAll(".hero .reveal").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 150);
    });
  }, 100);
});

console.log("✦ MillesVC Custom Store — Listo para vender.");
console.log("💡 Cambia el número de WhatsApp en CONFIG.WHATSAPP_NUMBER (línea 17 de app.js)");
