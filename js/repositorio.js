const WHATSAPP_NUMBER = "51946675656";
const PRECIO_CARPETA = "S/ 10.00";

const carpetasCursos = [
  { nombre: "Análisis Estructural", area: "Estructuras", precio: PRECIO_CARPETA },
  { nombre: "Cálculo Aplicado", area: "Ciencias Básicas", precio: PRECIO_CARPETA },
  { nombre: "Cálculo Diferencial", area: "Ciencias Básicas", precio: PRECIO_CARPETA },
  { nombre: "Cálculo en Varias Variables", area: "Ciencias Básicas", precio: PRECIO_CARPETA },
  { nombre: "Cálculo Integral", area: "Ciencias Básicas", precio: PRECIO_CARPETA },
  { nombre: "Dinámica", area: "Mecánica", precio: PRECIO_CARPETA },
  { nombre: "Estática", area: "Mecánica", precio: PRECIO_CARPETA },
  { nombre: "Física 1", area: "Ciencias Básicas", precio: PRECIO_CARPETA },
  { nombre: "Física 2", area: "Ciencias Básicas", precio: PRECIO_CARPETA },
  { nombre: "Física 3", area: "Ciencias Básicas", precio: PRECIO_CARPETA },
  { nombre: "Geología", area: "Geotecnia", precio: PRECIO_CARPETA },
  { nombre: "Introducción al Análisis Estructural", area: "General", precio: PRECIO_CARPETA },
  { nombre: "Mecánica de Fluidos", area: "Hidráulica", precio: PRECIO_CARPETA },
  { nombre: "Metrados en...", area: "Gestión", precio: PRECIO_CARPETA },
  { nombre: "Química 1", area: "Ciencias Básicas", precio: PRECIO_CARPETA },
  { nombre: "Resistencia de Materiales I", area: "Estructuras", precio: PRECIO_CARPETA },
  { nombre: "Resistencia de Materiales II", area: "Estructuras", precio: PRECIO_CARPETA }
];

const repoGrid = document.getElementById("repoGrid");
const repoSearch = document.getElementById("repoSearch");
const repoArea = document.getElementById("repoArea");
const repoModal = document.getElementById("repoModal");
const modalTitle = document.getElementById("modalTitle");
const modalArea = document.getElementById("modalArea");
const modalDriveLink = document.getElementById("modalDriveLink");
const closeModal = document.getElementById("closeModal");

let filtradasActuales = [...carpetasCursos];

function construirUrlWhatsApp(item) {
  const precioTexto = item.precio || PRECIO_CARPETA;
  const mensaje = [
    "✦━━━━━━━━━━━━━━━━━━━━✦",
    "  IDROGOTECH · CONSULTA DE CARPETA",
    "✦━━━━━━━━━━━━━━━━━━━━✦",
    "Hola, estoy interesado en este curso:",
    `▸ 𝐶𝑎𝑟𝑝𝑒𝑡𝑎: ${item.nombre}`,
    `▸ 𝐴́𝑟𝑒𝑎: ${item.area}`,
    `▸ 𝑃𝑟𝑒𝑐𝑖𝑜: ${precioTexto}`,
    "◈ ¿Me brindan detalles del contenido, acceso y entrega? ◈",
    "★ ¡Gracias! ★"
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

function renderCarpetas() {
  const texto = (repoSearch?.value || "").trim().toLowerCase();
  const area = repoArea?.value || "all";

  filtradasActuales = carpetasCursos.filter((item) => {
    const coincideTexto = item.nombre.toLowerCase().includes(texto);
    const coincideArea = area === "all" || item.area === area;
    return coincideTexto && coincideArea;
  });

  if (!repoGrid) return;

  repoGrid.innerHTML = filtradasActuales
    .map(
      (item, index) => `
      <div class="folder-pill" data-index="${index}" title="${item.nombre} - ${item.precio}">
        <span class="folder-left">
          <i class="fas fa-folder folder-icon" aria-hidden="true"></i>
          <span class="folder-name">${item.nombre}</span>
        </span>
        <button type="button" class="folder-menu" data-action="menu" aria-label="Opciones de ${item.nombre}">
          <i class="fas fa-ellipsis-v" aria-hidden="true"></i>
        </button>
      </div>
    `
    )
    .join("");
}

function abrirCarpeta(item) {
  if (!repoModal) return;
  modalTitle.textContent = item.nombre;
  modalArea.textContent = `Área: ${item.area} · Precio: ${item.precio}`;
  modalDriveLink.href = construirUrlWhatsApp(item);
  modalDriveLink.target = "_blank";
  modalDriveLink.rel = "noopener noreferrer";
  repoModal.classList.add("active");
}

repoGrid?.addEventListener("click", (e) => {
  const pill = e.target.closest(".folder-pill");
  if (!pill) return;
  const item = filtradasActuales[Number(pill.dataset.index)];
  if (!item) return;
  abrirCarpeta(item);
});

closeModal?.addEventListener("click", () => repoModal.classList.remove("active"));
repoModal?.addEventListener("click", (e) => {
  if (e.target === repoModal) repoModal.classList.remove("active");
});

repoSearch?.addEventListener("input", renderCarpetas);
repoArea?.addEventListener("change", renderCarpetas);
renderCarpetas();
