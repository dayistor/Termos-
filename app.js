// ======================= app.js =======================

// ======================================================
// 🎨 EFECTO DEGRADADO HSL CON MOUSE MOVE (ROJO VINO)
// ======================================================

document.addEventListener('mousemove', (e) => {
    // Matiz (H): 353 (Rojo Vino)
    const hue = 353;
    // Saturación (S): 65% (Fija para mantener el tono de marca)
    const saturation = 65; 
    
    const viewportHeight = window.innerHeight;
    
    // Obtenemos la posición vertical del ratón (Y), normalizada de 0 (arriba) a 1 (abajo)
    const normalizedY = e.clientY / viewportHeight;
    
    // Luminosidad (L) varía de 80 (arriba, claro) a 15 (abajo, oscuro)
    const luminosity = 80 - (normalizedY * 65); 
    
    // Generamos el color HSL
    const color = `hsl(${hue}, ${saturation}%, ${luminosity}%)`;
    
    // Aplicamos al fondo del body
    document.body.style.backgroundColor = color;
});

// ======================================================
// /🎨 EFECTO DEGRADADO HSL CON MOUSE MOVE (ROJO VINO)
// ======================================================


// ================== LÓGICA DE PEDIDO Y ACTIVIDADES DOM ==================

/** Utilidad: formatea a moneda MXN */
function toMXN(num) {
  return Number(num || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

document.addEventListener('DOMContentLoaded', () => {
  // Referencias a elementos que usaremos:
  const form = document.getElementById('formPedido');
  const outNombre = document.getElementById('outNombre');
  const outLista  = document.getElementById('outLista');
  const outTotal  = document.getElementById('outTotal');
  const btnConfirmar = document.getElementById('btnConfirmar');
  const confirmNombre = document.getElementById('confirmNombre');

  // Ajuste para evitar error si no existe el toast (se mantiene por la estructura)
  const toastEl  = document.getElementById('toastAviso');
  if (typeof bootstrap !== 'undefined' && toastEl && bootstrap?.Toast) {
    const toastBtn = document.getElementById('btnToast');
    const toast    = bootstrap.Toast.getOrCreateInstance(toastEl);
    toastBtn?.addEventListener('click', () => toast.show());
  }


  // Lógica de Pedido (se mantiene la estructura base)
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault(); 
      const total = 1200; // Valor de ejemplo
      outNombre.textContent = "Cliente Ejemplar";
      outLista.innerHTML = '<li>Termo (3)</li>';
      outTotal.textContent = toMXN(total);
      btnConfirmar.disabled = false;
      confirmNombre.textContent = "Cliente Ejemplar";
    });

    form.addEventListener('reset', () => {
      setTimeout(() => {
        outNombre.textContent = '—';
        outLista.innerHTML = '<li class="text-muted">Aún no has generado tu pedido.</li>';
        outTotal.textContent = '$0';
        btnConfirmar.disabled = true;
      }, 0);
    });
  }

// ================== Actividades DOM (Ajustadas a tu paleta) ==================

  // -------- Actividad 1: Banner con getElementById (usa bg-info -> color suave) --------
  const banner = document.getElementById('banner');
  const btnPromo = document.getElementById('btnPromo');

  btnPromo?.addEventListener('click', () => {
    if (!banner) return;
    banner.classList.remove('bg-dark', 'bg-primary', 'bg-success', 'bg-info', 'bg-danger', 'bg-warning');
    banner.classList.add('bg-info'); 
    banner.classList.remove('text-white');
    banner.classList.add('text-dark');
  });

  // -------- Actividad 2: Testimonios (usa text-primary y text-dark) --------
  const vipItems = document.getElementsByClassName('testimonio-vip');
  for (const item of vipItems) {
    item.classList.add('text-primary'); 
  }

  const allParagraphs = document.getElementsByTagName('p');
  for (const p of allParagraphs) {
    p.classList.remove('text-danger');
    p.classList.add('text-dark'); 
  }

  // -------- Actividad 3: Formulario de contacto (usa bg-info y text-primary) --------
  const firstTextInput = document.querySelector('#contacto input[type="text"]');
  firstTextInput?.classList.add('bg-info', 'bg-opacity-10'); 

  const contactoButtons = document.querySelectorAll('#contacto button');
  contactoButtons.forEach(btn => {
    btn.classList.remove('btn-primary', 'btn-outline-secondary');
    btn.classList.add('btn-primary'); 
  });

  const nombreInputs = document.getElementsByName('nombre');
  if (nombreInputs.length > 0) {
    const nombreInput = nombreInputs[0];
    nombreInput.classList.add('text-primary'); 
    const label = document.querySelector('label[for="nombre"]'); 
    label?.classList.add('text-primary');
  }
  
  // ======= WhatsApp flotante (sin cambios) =======
  const waBtn = document.querySelector('.whatsapp-float');
  if (waBtn) {
    const h = new Date().getHours();
    const enHorario = h >= 9 && h < 18;
    const msg = enHorario ? '¡Respondo ahora!' : 'Fuera de horario, te contesto pronto';
    waBtn.title = `WhatsApp — ${msg}`;
    waBtn.setAttribute('aria-label', `Chatea por WhatsApp — ${msg}`);

    const telefono = '527221234567';
    const texto = encodeURIComponent('Hola, vengo del sitio. Me interesa información.');
    waBtn.href = `https://wa.me/${telefono}?text=${texto}`;

    const UMBRAL = 300;
    const toggleWA = () => {
      if (window.scrollY > UMBRAL) {
        waBtn.classList.add('show');
      } else {
        waBtn.classList.remove('show');
      }
    };
    toggleWA();
    window.addEventListener('scroll', toggleWA, { passive: true });
  }
});