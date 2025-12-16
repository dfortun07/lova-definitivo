const WHATSAPP = "59164030721";
const PRECIO = 120;

// ✅ Tus modelos (nombres como en tu lista)
const productos = [
  { nombre: "carpediem", img: "img/catalogo/carpediem.jpg" },
  { nombre: "drinkdrankdrunk", img: "img/catalogo/drinkdrankdrunk.jpg" },
  { nombre: "dtmf", img: "img/catalogo/dtmf.jpg" },
  { nombre: "ferxxo", img: "img/catalogo/ferxxo.jpg" },
  { nombre: "imnotwhothinkiam", img: "img/catalogo/imnotwhothinkiam.jpg" },
  { nombre: "miloj", img: "img/catalogo/miloj.jpg" },
  { nombre: "mora", img: "img/catalogo/mora.jpg" },
  { nombre: "porsche", img: "img/catalogo/porsche.jpg" },
  { nombre: "rosas", img: "img/catalogo/rosas.jpg" },
  { nombre: "saturday", img: "img/catalogo/saturday.jpg" },
  { nombre: "tonyMontana", img: "img/catalogo/tonymontana.jpg" },
  { nombre: "trago", img: "img/catalogo/trago.jpg" },
  { nombre: "travisscott", img: "img/catalogo/travisscott.jpg" },
  { nombre: "vintagemotors", img: "img/catalogo/vintagemotors.jpg" },
  { nombre: "walt-wiskey", img: "img/catalogo/walt-wiskey.jpg" },

  // Si tienes estas también, pon sus imágenes con esos nombres:
  { nombre: "error404", img: "img/catalogo/error404.jpg" },
  { nombre: "personalizada", img: "img/catalogo/personalizada.jpg" },
  { nombre: "mood of the day", img: "img/catalogo/mood-of-the-day.jpg" },
];

// ✅ link WhatsApp normal (modelo específico)
function linkWhatsAppModelo(nombre) {
  const msg = `Hola LÖVA 👕,
Quiero el modelo: "${nombre}"
Precio: Bs. ${PRECIO}

Talla: [ ]   Color: [ ]   Cantidad: [ ]`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

// ✅ link WhatsApp para “a tu criterio”
function linkWhatsAppPersonalizado() {
  const msg = `Hola LÖVA 👕,
Quiero una polera PERSONALIZADA a mi criterio.

Idea / Modelo que quiero: (escribe aquí)
Talla: [ ]   Color: [ ]   Cantidad: [ ]`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

function renderCatalogo() {
  const grid = document.getElementById("catalogoGrid");
  if (!grid) return;

  grid.innerHTML = "";

  // 1) Productos normales
  productos.forEach((p) => {
    grid.innerHTML += `
      <div class="col-md-6 col-lg-4 col-xl-3">
        <div class="card h-100 shadow-sm border-0">
          <img src="${p.img}" class="product-img" alt="${p.nombre}">
          <div class="card-body text-center">
            <h5 class="card-title fw-bold text-capitalize">${p.nombre}</h5>
            <p class="small text-muted mb-2">Tallas: S, M, L, XL</p>
            <p class="h4 text-success mb-3">Bs. ${PRECIO.toFixed(2)}</p>
            <a class="btn btn-success w-100" target="_blank" href="${linkWhatsAppModelo(p.nombre)}">
              <i class="bi bi-whatsapp me-2"></i>Comprar
            </a>
          </div>
        </div>
      </div>
    `;
  });

  // 2) Card extra: “A tu criterio”
  grid.innerHTML += `
    <div class="col-md-6 col-lg-4 col-xl-3">
      <div class="card h-100 shadow-sm border-0">
        <div class="d-flex align-items-center justify-content-center" style="height:250px; background: linear-gradient(135deg, #2E8B57, #228B22);">
          <div class="text-white text-center px-3">
            <i class="bi bi-magic fs-1"></i>
            <h5 class="mt-2 mb-0 fw-bold">A tu criterio</h5>
            <small>Elige cualquier idea</small>
          </div>
        </div>
        <div class="card-body text-center">
          <h5 class="card-title fw-bold">Personalizada</h5>
          <p class="small text-muted mb-2">Dinos tu idea por WhatsApp</p>
          <p class="h4 text-success mb-3">Bs. ${PRECIO.toFixed(2)}</p>
          <a class="btn btn-primary w-100" target="_blank" href="${linkWhatsAppPersonalizado()}">
            <i class="bi bi-chat-left-text me-2"></i>Escribir al Admin
          </a>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", renderCatalogo);
