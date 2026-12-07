const estados = [
  { id: "pendiente", etiqueta: "Pendientes", lista: "lista-pendientes", contador: "contador-pendientes" },
  { id: "proceso", etiqueta: "En proceso", lista: "lista-proceso", contador: "contador-proceso" },
  { id: "finalizado", etiqueta: "Finalizado", lista: "lista-finalizados", contador: "contador-finalizados" }
];

const claveAlmacenamiento = "cetis54.organizador.actividades.v1";
const formulario = document.querySelector("#formulario-actividad");
const listaTablero = document.querySelector("#tablero-kanban");
const campoBusqueda = document.querySelector("#buscar-actividad");
const filtroTipo = document.querySelector("#filtrar-tipo");
const mensajeFormulario = document.querySelector("#mensaje-formulario");
const botonGuardar = document.querySelector("#guardar-actividad");
const botonCancelar = document.querySelector("#cancelar-edicion");
const resumenTablero = document.querySelector("#resumen-tablero");
let actividades = cargarActividades();
let idArrastrado = "";

function cargarActividades() {
  try {
    const guardadas = JSON.parse(localStorage.getItem(claveAlmacenamiento) || "[]");
    return Array.isArray(guardadas) ? guardadas : [];
  } catch {
    return [];
  }
}

function guardarActividades() {
  try {
    localStorage.setItem(claveAlmacenamiento, JSON.stringify(actividades));
    mensajeFormulario.textContent = "Guardado en este navegador.";
  } catch {
    mensajeFormulario.textContent = "No se pudo guardar. Revisa el almacenamiento disponible en el navegador.";
  }
}

function escaparHTML(texto = "") {
  return String(texto).replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[caracter]);
}

function fechaLocalISO(fecha = new Date()) {
  const año = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const día = String(fecha.getDate()).padStart(2, "0");
  return `${año}-${mes}-${día}`;
}

function convertirFechaISO(valor) {
  if (!valor) return null;
  const [año, mes, día] = valor.split("-").map(Number);
  return new Date(año, mes - 1, día);
}

function mostrarFecha(valor) {
  const fecha = convertirFechaISO(valor);
  if (!fecha) return "";
  return new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", year: "numeric" }).format(fecha);
}

function textoFechaEntrega(actividad) {
  if (!actividad.fechaEntrega) return { texto: "Sin fecha de entrega", clase: "" };
  const fechaEntrega = convertirFechaISO(actividad.fechaEntrega);
  const hoy = convertirFechaISO(fechaLocalISO());
  const diferencia = Math.round((fechaEntrega - hoy) / 86400000);

  if (actividad.estado === "finalizado") {
    return { texto: `Fecha de entrega: ${mostrarFecha(actividad.fechaEntrega)}`, clase: "" };
  }
  if (diferencia < 0) return { texto: `Vencida: ${mostrarFecha(actividad.fechaEntrega)}`, clase: "urgente" };
  if (diferencia === 0) return { texto: "Vence hoy", clase: "urgente" };
  if (diferencia === 1) return { texto: "Vence mañana", clase: "urgente" };
  return { texto: `Entrega: ${mostrarFecha(actividad.fechaEntrega)}`, clase: "" };
}

function crearTarjeta(actividad) {
  const prioridad = { alta: "Alta", media: "Media", baja: "Baja" }[actividad.prioridad] || "Media";
  const fechaEntrega = textoFechaEntrega(actividad);
  const detalleMateria = actividad.materia
    ? `<p class="materia-tarjeta">${escaparHTML(actividad.materia)}</p>`
    : "";
  const descripcion = actividad.descripcion
    ? `<p class="descripcion-tarjeta">${escaparHTML(actividad.descripcion)}</p>`
    : "";
  const inicio = actividad.estado === "proceso" && actividad.fechaInicio
    ? `<p class="dato-fecha">Inició: ${mostrarFecha(actividad.fechaInicio)}</p>`
    : "";
  const finalizacion = actividad.estado === "finalizado" && actividad.fechaFinalizacion
    ? `<p class="dato-fecha">Finalizó: ${mostrarFecha(actividad.fechaFinalizacion)}</p>`
    : "";

  return `
    <article class="tarjeta-actividad" draggable="true" data-id="${escaparHTML(actividad.id)}">
      <div class="etiquetas-tarjeta">
        <span class="etiqueta">${escaparHTML(actividad.tipo)}</span>
        <span class="etiqueta prioridad-${escaparHTML(actividad.prioridad)}">Importancia ${escaparHTML(prioridad)}</span>
      </div>
      <h3>${escaparHTML(actividad.titulo)}</h3>
      ${detalleMateria}
      ${descripcion}
      <p class="dato-fecha ${fechaEntrega.clase}">${fechaEntrega.texto}</p>
      ${inicio}
      ${finalizacion}
      <div class="acciones-tarjeta">
        <button class="accion-tarjeta" type="button" data-accion="editar" data-id="${escaparHTML(actividad.id)}">Editar</button>
        <button class="accion-tarjeta" type="button" data-accion="eliminar" data-id="${escaparHTML(actividad.id)}">Eliminar</button>
        <select class="selector-estado" data-accion="mover" data-id="${escaparHTML(actividad.id)}" aria-label="Cambiar estado de ${escaparHTML(actividad.titulo)}">
          ${estados.map((estado) => `<option value="${estado.id}" ${estado.id === actividad.estado ? "selected" : ""}>${estado.etiqueta}</option>`).join("")}
        </select>
      </div>
    </article>`;
}

function obtenerActividadesVisibles() {
  const consulta = campoBusqueda.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const tipo = filtroTipo.value;
  return actividades.filter((actividad) => {
    const texto = `${actividad.titulo} ${actividad.materia} ${actividad.descripcion}`
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return (!consulta || texto.includes(consulta)) && (tipo === "todos" || actividad.tipo === tipo);
  });
}

function dibujarTablero() {
  const visibles = obtenerActividadesVisibles();
  resumenTablero.textContent = `Mostrando ${visibles.length} de ${actividades.length} actividades`;

  estados.forEach((estado) => {
    const enColumna = visibles
      .filter((actividad) => actividad.estado === estado.id)
      .sort((primera, segunda) => {
        const fechaPrimera = primera.fechaEntrega || "9999-12-31";
        const fechaSegunda = segunda.fechaEntrega || "9999-12-31";
        const ordenPrioridad = { alta: 0, media: 1, baja: 2 };
        return fechaPrimera.localeCompare(fechaSegunda) || ordenPrioridad[primera.prioridad] - ordenPrioridad[segunda.prioridad];
      });
    document.querySelector(`#${estado.contador}`).textContent = enColumna.length;
    document.querySelector(`#${estado.lista}`).innerHTML = enColumna.length
      ? enColumna.map(crearTarjeta).join("")
      : `<p class="estado-vacio">${visibles.length ? "No hay actividades en esta columna." : "No hay resultados para esta búsqueda."}</p>`;
  });
}

function limpiarFormulario() {
  formulario.reset();
  document.querySelector("#id-actividad").value = "";
  document.querySelector("#prioridad-actividad").value = "media";
  botonGuardar.textContent = "Agregar al tablero";
  botonCancelar.classList.add("oculto");
  document.querySelector("#titulo-formulario").textContent = "Agregar al tablero";
}

function cambiarEstado(id, nuevoEstado) {
  const actividad = actividades.find((elemento) => elemento.id === id);
  if (!actividad || !estados.some((estado) => estado.id === nuevoEstado)) return;

  if (nuevoEstado === "proceso" && actividad.estado !== "proceso") {
    actividad.fechaInicio = fechaLocalISO();
    actividad.fechaFinalizacion = "";
  } else if (nuevoEstado === "finalizado" && actividad.estado !== "finalizado") {
    actividad.fechaFinalizacion = fechaLocalISO();
  } else if (nuevoEstado === "pendiente" && actividad.estado !== "pendiente") {
    actividad.fechaInicio = "";
    actividad.fechaFinalizacion = "";
  }

  actividad.estado = nuevoEstado;
  guardarActividades();
  dibujarTablero();
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const id = document.querySelector("#id-actividad").value;
  const datos = {
    titulo: document.querySelector("#titulo-actividad").value.trim(),
    tipo: document.querySelector("#tipo-actividad").value,
    materia: document.querySelector("#materia-actividad").value.trim(),
    fechaEntrega: document.querySelector("#fecha-entrega").value,
    prioridad: document.querySelector("#prioridad-actividad").value,
    descripcion: document.querySelector("#descripcion-actividad").value.trim()
  };
  if (!datos.titulo) return;

  if (id) {
    const actividad = actividades.find((elemento) => elemento.id === id);
    if (!actividad) return;
    Object.assign(actividad, datos);
    mensajeFormulario.textContent = "Actividad actualizada.";
  } else {
    actividades.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      ...datos,
      estado: "pendiente",
      fechaInicio: "",
      fechaFinalizacion: ""
    });
    mensajeFormulario.textContent = "Actividad agregada a Pendientes.";
  }

  guardarActividades();
  limpiarFormulario();
  dibujarTablero();
});

botonCancelar.addEventListener("click", () => {
  limpiarFormulario();
  mensajeFormulario.textContent = "Edición cancelada.";
});

listaTablero.addEventListener("change", (evento) => {
  if (evento.target.dataset.accion === "mover") {
    cambiarEstado(evento.target.dataset.id, evento.target.value);
  }
});

listaTablero.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) return;
  const actividad = actividades.find((elemento) => elemento.id === boton.dataset.id);
  if (!actividad) return;

  if (boton.dataset.accion === "eliminar") {
    if (!window.confirm(`¿Eliminar “${actividad.titulo}” del organizador?`)) return;
    actividades = actividades.filter((elemento) => elemento.id !== actividad.id);
    guardarActividades();
    dibujarTablero();
    return;
  }

  if (boton.dataset.accion === "editar") {
    document.querySelector("#id-actividad").value = actividad.id;
    document.querySelector("#titulo-actividad").value = actividad.titulo;
    document.querySelector("#tipo-actividad").value = actividad.tipo;
    document.querySelector("#materia-actividad").value = actividad.materia;
    document.querySelector("#fecha-entrega").value = actividad.fechaEntrega;
    document.querySelector("#prioridad-actividad").value = actividad.prioridad;
    document.querySelector("#descripcion-actividad").value = actividad.descripcion;
    document.querySelector("#titulo-formulario").textContent = "Editar actividad";
    botonGuardar.textContent = "Guardar cambios";
    botonCancelar.classList.remove("oculto");
    document.querySelector(".panel-formulario").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

listaTablero.addEventListener("dragstart", (evento) => {
  const tarjeta = evento.target.closest(".tarjeta-actividad");
  if (!tarjeta || evento.target.closest("button, select")) {
    evento.preventDefault();
    return;
  }
  idArrastrado = tarjeta.dataset.id;
  tarjeta.classList.add("arrastrando");
  evento.dataTransfer.effectAllowed = "move";
  evento.dataTransfer.setData("text/plain", idArrastrado);
});

listaTablero.addEventListener("dragend", () => {
  idArrastrado = "";
  document.querySelectorAll(".tarjeta-actividad.arrastrando").forEach((tarjeta) => tarjeta.classList.remove("arrastrando"));
  document.querySelectorAll(".columna-kanban.arrastre-activo").forEach((columna) => columna.classList.remove("arrastre-activo"));
});

listaTablero.addEventListener("dragover", (evento) => {
  const columna = evento.target.closest(".columna-kanban");
  if (!columna) return;
  evento.preventDefault();
  columna.classList.add("arrastre-activo");
});

listaTablero.addEventListener("dragleave", (evento) => {
  const columna = evento.target.closest(".columna-kanban");
  if (columna && !columna.contains(evento.relatedTarget)) columna.classList.remove("arrastre-activo");
});

listaTablero.addEventListener("drop", (evento) => {
  const columna = evento.target.closest(".columna-kanban");
  const id = evento.dataTransfer.getData("text/plain") || idArrastrado;
  if (!columna || !id) return;
  evento.preventDefault();
  columna.classList.remove("arrastre-activo");
  cambiarEstado(id, columna.dataset.estado);
});

campoBusqueda.addEventListener("input", dibujarTablero);
filtroTipo.addEventListener("change", dibujarTablero);
dibujarTablero();
