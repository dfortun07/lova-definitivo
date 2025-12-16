const STORAGE_KEY = "lova_pedidos_demo";

function seedData(){
  return [
    { id: 1, cliente: "Juan Pérez", producto: "Polera Anime", talla: "M", color: "Negro", estado: "Pendiente", cantidad: 1, precio: 120 },
    { id: 2, cliente: "María López", producto: "Polera Autos", talla: "L", color: "Blanco", estado: "En proceso", cantidad: 2, precio: 120 },
    { id: 3, cliente: "Carlos Rojas", producto: "Polera Personalizada", talla: "XL", color: "Verde", estado: "Entregado", cantidad: 1, precio: 120 },
  ];
}

function loadPedidos(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const init = seedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
    return init;
  }
  try {
    return JSON.parse(raw);
  } catch {
    const init = seedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
    return init;
  }
}

function savePedidos(pedidos){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pedidos));
}

function calcularKPIs(pedidos){
  const totalPedidos = pedidos.length;

  const clientesSet = new Set(pedidos.map(p => (p.cliente || "").trim().toLowerCase()).filter(Boolean));
  const totalClientes = clientesSet.size;

  const totalVentas = pedidos.reduce((acc, p) => acc + (Number(p.precio) * Number(p.cantidad)), 0);

  document.getElementById("kpiPedidos").textContent = totalPedidos;
  document.getElementById("kpiClientes").textContent = totalClientes;
  document.getElementById("kpiTotal").textContent = `Bs. ${totalVentas}`;
}

function matchText(pedido, q){
  const text = `${pedido.cliente} ${pedido.producto} ${pedido.talla} ${pedido.color} ${pedido.estado}`.toLowerCase();
  return text.includes(q);
}

function renderTabla(pedidos){
  const tbody = document.getElementById("tablaPedidos");
  const badge = document.getElementById("badgeCount");

  const q = (document.getElementById("searchInput").value || "").trim().toLowerCase();
  const estado = document.getElementById("filterEstado").value;

  const filtrados = pedidos.filter(p => {
    const okQ = q ? matchText(p, q) : true;
    const okE = estado === "Todos" ? true : p.estado === estado;
    return okQ && okE;
  });

  badge.textContent = `${filtrados.length} items`;

  tbody.innerHTML = "";
  filtrados.forEach((p, idx) => {
    const total = Number(p.precio) * Number(p.cantidad);

    tbody.innerHTML += `
      <tr>
        <td>${idx + 1}</td>
        <td class="fw-semibold">${p.cliente}</td>
        <td>${p.producto}</td>
        <td><span class="badge text-bg-light border">${p.talla}</span></td>
        <td>${p.color}</td>
        <td>${badgeEstado(p.estado)}</td>
        <td class="text-end fw-bold text-success">Bs. ${total}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-secondary me-2" onclick="cambiarEstado(${p.id})">
            <i class="bi bi-arrow-repeat"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger" onclick="eliminarPedido(${p.id})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

function badgeEstado(estado){
  if (estado === "Pendiente") return `<span class="badge text-bg-warning">Pendiente</span>`;
  if (estado === "En proceso") return `<span class="badge text-bg-primary">En proceso</span>`;
  return `<span class="badge text-bg-success">Entregado</span>`;
}

function nextEstado(actual){
  if (actual === "Pendiente") return "En proceso";
  if (actual === "En proceso") return "Entregado";
  return "Pendiente";
}

window.eliminarPedido = function(id){
  let pedidos = loadPedidos();
  pedidos = pedidos.filter(p => p.id !== id);
  savePedidos(pedidos);
  refresh();
};

window.cambiarEstado = function(id){
  const pedidos = loadPedidos();
  const i = pedidos.findIndex(p => p.id === id);
  if (i >= 0) {
    pedidos[i].estado = nextEstado(pedidos[i].estado);
    savePedidos(pedidos);
    refresh();
  }
};

function refresh(){
  const pedidos = loadPedidos();
  calcularKPIs(pedidos);
  renderTabla(pedidos);
}

document.addEventListener("DOMContentLoaded", () => {
  const btnAdd = document.getElementById("btnAddPedido");
  const btnReset = document.getElementById("btnResetDemo");
  const btnExport = document.getElementById("btnExportDemo");

  const searchInput = document.getElementById("searchInput");
  const filterEstado = document.getElementById("filterEstado");

  const pedidoModalEl = document.getElementById("pedidoModal");
  const pedidoModal = new bootstrap.Modal(pedidoModalEl);

  const form = document.getElementById("pedidoForm");

  btnAdd.addEventListener("click", () => pedidoModal.show());

  btnReset.addEventListener("click", () => {
    const init = seedData();
    savePedidos(init);
    refresh();
    alert("Demo reiniciada ✅");
  });

  btnExport.addEventListener("click", () => {
    const pedidos = loadPedidos();
    console.log("EXPORT DEMO (pedidos):", pedidos);
    alert("Export demo listo ✅\n(Se imprimió en la consola: F12 > Console)");
  });

  searchInput.addEventListener("input", refresh);
  filterEstado.addEventListener("change", refresh);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const pedidos = loadPedidos();
    const nextId = pedidos.length ? Math.max(...pedidos.map(p => p.id)) + 1 : 1;

    const nuevo = {
      id: nextId,
      cliente: document.getElementById("fCliente").value.trim(),
      producto: document.getElementById("fProducto").value.trim(),
      talla: document.getElementById("fTalla").value,
      color: document.getElementById("fColor").value.trim(),
      estado: document.getElementById("fEstado").value,
      cantidad: Number(document.getElementById("fCantidad").value),
      precio: Number(document.getElementById("fPrecio").value),
    };

    pedidos.unshift(nuevo);
    savePedidos(pedidos);

    form.reset();
    document.getElementById("fPrecio").value = 120;
    document.getElementById("fCantidad").value = 1;

    pedidoModal.hide();
    refresh();
  });

  refresh();
});
