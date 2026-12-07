
const formulario = document.getElementById("formReporte");
const listaReportes = document.getElementById("listaReportes");

let reportes = JSON.parse(localStorage.getItem("reportes")) || [];

function seleccionar(categoria) {
    document.getElementById("tipo").value = categoria;
    document.getElementById("reporte").scrollIntoView({
        behavior: "smooth"
    });
}

function mostrarReportes() {
    listaReportes.innerHTML = "";

    if (reportes.length === 0) {
        listaReportes.innerHTML =
            '<p class="vacio">Todavía no hay reportes registrados.</p>';
        return;
    }

    reportes.forEach((reporte, index) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "reporte";

        const titulo = document.createElement("h3");
        titulo.textContent = `Reporte #${index + 1} - ${reporte.tipo}`;

        const datos = [
            `Nombre: ${reporte.nombre}`,
            `Ubicación: ${reporte.ubicacion}`,
            `Descripción: ${reporte.descripcion}`,
            `Prioridad: ${reporte.prioridad}`,
            `Fecha: ${reporte.fecha}`
        ];

        tarjeta.appendChild(titulo);

        datos.forEach(dato => {
            const parrafo = document.createElement("p");
            parrafo.textContent = dato;
            tarjeta.appendChild(parrafo);
        });

        listaReportes.appendChild(tarjeta);
    });
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nuevoReporte = {
        nombre: document.getElementById("nombre").value,
        tipo: document.getElementById("tipo").value,
        ubicacion: document.getElementById("ubicacion").value,
        descripcion: document.getElementById("descripcion").value,
        prioridad: document.getElementById("prioridad").value,
        fecha: new Date().toLocaleString("es-MX")
    };

    reportes.push(nuevoReporte);

    localStorage.setItem("reportes", JSON.stringify(reportes));

    document.getElementById("mensaje").textContent =
        "¡Reporte registrado correctamente!";

    document.getElementById("mensaje").style.color = "green";

    formulario.reset();

    mostrarReportes();
});

mostrarReportes();


// ======================================
// NAVEGACION DE NUEVOS APARTADOS
// ======================================

function irLaboratorios() {
    document.getElementById("laboratorios").scrollIntoView({
        behavior: "smooth"
    });
}

function irIncidentes() {
    document.getElementById("incidentes").scrollIntoView({
        behavior: "smooth"
    });
}


// ======================================
// LABORATORIOS DE COMPUTO
// ======================================

function agregarProblema() {

    const lista = document.getElementById("listaProblemas");

    const nuevo = document.createElement("div");

    nuevo.className = "problema-equipo";

    nuevo.innerHTML = `
        <label>Tipo de problema:</label>

        <select class="tipoProblema" required>
            <option value="">Selecciona el problema</option>
            <option>CPU no prende</option>
            <option>No tiene internet</option>
            <option>Monitor no prende</option>
            <option>Tiene pantalla azul (error)</option>
            <option>El mouse no sirve</option>
            <option>El teclado no sirve</option>
            <option>No prende y solo suena un pitido</option>
        </select>

        <label>¿Cuántas computadoras tienen este problema?</label>

        <input type="number"
            class="cantidadProblema"
            min="1"
            placeholder="Cantidad"
            required>
    `;

    lista.appendChild(nuevo);
}


// Recuperar reportes guardados
let reportesLaboratorio =
    JSON.parse(localStorage.getItem("reportesLaboratorio")) || [];

const formLaboratorio =
    document.getElementById("formLaboratorio");

formLaboratorio.addEventListener("submit", function(event) {

    event.preventDefault();

    const problemas = [];

    const bloques = document.querySelectorAll(".problema-equipo");

    for (const bloque of bloques) {

        const tipo = bloque.querySelector(".tipoProblema").value;
        const cantidad = Number(
            bloque.querySelector(".cantidadProblema").value
        );

        if (!tipo || !Number.isInteger(cantidad) || cantidad < 1) {
            alert("Revisa los problemas y las cantidades.");
            return;
        }

        problemas.push({
            tipo: tipo,
            cantidad: cantidad
        });
    }

    const nuevoReporte = {

        laboratorio: document.getElementById("laboratorio").value,

        problemas: problemas,

        observaciones:
            document.getElementById("observacionesLab").value,

        fecha: new Date().toLocaleString("es-MX"),

        destinatario: "Soporte técnico",

        estado: "Pendiente"

    };

    reportesLaboratorio.push(nuevoReporte);

    localStorage.setItem(
        "reportesLaboratorio",
        JSON.stringify(reportesLaboratorio)
    );

    document.getElementById("mensajeLaboratorio").textContent =
        "¡Reporte registrado para soporte técnico!";

    document.getElementById("mensajeLaboratorio").style.color = "green";

    formLaboratorio.reset();

    document.getElementById("listaProblemas").innerHTML = `
        <div class="problema-equipo">
            <label>Tipo de problema:</label>
            <select class="tipoProblema" required>
                <option value="">Selecciona el problema</option>
                <option>CPU no prende</option>
                <option>No tiene internet</option>
                <option>Monitor no prende</option>
                <option>Tiene pantalla azul (error)</option>
                <option>El mouse no sirve</option>
                <option>El teclado no sirve</option>
                <option>No prende y solo suena un pitido</option>
            </select>

            <label>¿Cuántas computadoras tienen este problema?</label>
            <input type="number" class="cantidadProblema"
                min="1" placeholder="Ej. 3" required>
        </div>
    `;

    mostrarReportesEspeciales();
});


// ======================================
// INCIDENTES Y PELEAS
// ======================================

function mostrarTestimonio() {

    const testigo = document.getElementById("testigo").value;

    const datos = document.getElementById("datosTestigo");

    const campo = document.getElementById("testimonio");

    if (testigo === "Sí") {

        datos.style.display = "block";
        campo.required = true;

    } else {

        datos.style.display = "none";
        campo.required = false;
        campo.value = "";

    }
}


function agregarInvolucrado() {

    const lista = document.getElementById("listaInvolucrados");

    const nuevo = document.createElement("div");

    nuevo.className = "persona-involucrada";

    nuevo.innerHTML = `
        <label>Nombre completo:</label>

        <input type="text"
            class="nombreInvolucrado"
            placeholder="Nombre y apellidos"
            required>

        <label>Grado:</label>

        <select class="gradoInvolucrado" required>
            <option value="">Selecciona el grado</option>
            <option>1°</option>
            <option>2°</option>
            <option>3°</option>
            <option>4°</option>
            <option>5°</option>
            <option>6°</option>
        </select>

        <label>Grupo:</label>

        <input type="text"
            class="grupoInvolucrado"
            placeholder="Ej. A, B, C..."
            required>
    `;

    lista.appendChild(nuevo);
}


let reportesIncidentes =
    JSON.parse(localStorage.getItem("reportesIncidentes")) || [];

const formIncidente =
    document.getElementById("formIncidente");

formIncidente.addEventListener("submit", function(event) {

    event.preventDefault();

    const involucrados = [];

    const personas = document.querySelectorAll(
        ".persona-involucrada"
    );

    for (const persona of personas) {

        involucrados.push({

            nombre: persona.querySelector(
                ".nombreInvolucrado"
            ).value,

            grado: persona.querySelector(
                ".gradoInvolucrado"
            ).value,

            grupo: persona.querySelector(
                ".grupoInvolucrado"
            ).value

        });

    }

    const testigo = document.getElementById("testigo").value;

    const nuevoIncidente = {

        reportante:
            document.getElementById("nombreReportante").value,

        fueTestigo: testigo,

        testimonio:
            testigo === "Sí"
                ? document.getElementById("testimonio").value
                : "No proporcionó testimonio",

        involucrados: involucrados,

        descripcion:
            document.getElementById("descripcionIncidente").value,

        fecha: new Date().toLocaleString("es-MX"),

        destinatario: "Orientación Educativa",

        estado: "Pendiente"

    };

    reportesIncidentes.push(nuevoIncidente);

    localStorage.setItem(
        "reportesIncidentes",
        JSON.stringify(reportesIncidentes)
    );

    document.getElementById("mensajeIncidente").textContent =
        "¡Incidente registrado para Orientación Educativa!";

    document.getElementById("mensajeIncidente").style.color = "green";

    formIncidente.reset();

    document.getElementById("listaInvolucrados").innerHTML = `
        <div class="persona-involucrada">
            <label>Nombre completo:</label>
            <input type="text" class="nombreInvolucrado"
                placeholder="Nombre y apellidos" required>

            <label>Grado:</label>
            <select class="gradoInvolucrado" required>
                <option value="">Selecciona el grado</option>
                <option>1°</option>
                <option>2°</option>
                <option>3°</option>
                <option>4°</option>
                <option>5°</option>
                <option>6°</option>
            </select>

            <label>Grupo:</label>
            <input type="text" class="grupoInvolucrado"
                placeholder="Ej. A, B, C..." required>
        </div>
    `;

    mostrarTestimonio();
    mostrarReportesEspeciales();

});


// ======================================
// MOSTRAR LOS REPORTES ESPECIALES
// ======================================

function mostrarReportesEspeciales() {

    let contenedorLab =
        document.getElementById("listaReportesLaboratorio");

    let contenedorIncidentes =
        document.getElementById("listaReportesIncidentes");

    if (!contenedorLab) {

        contenedorLab = document.createElement("div");
        contenedorLab.id = "listaReportesLaboratorio";

        document.getElementById("laboratorios")
            .appendChild(contenedorLab);

    }

    if (!contenedorIncidentes) {

        contenedorIncidentes = document.createElement("div");
        contenedorIncidentes.id = "listaReportesIncidentes";

        document.getElementById("incidentes")
            .appendChild(contenedorIncidentes);

    }

    contenedorLab.innerHTML = "<h3>Reportes de laboratorios registrados</h3>";

    reportesLaboratorio.forEach((reporte, index) => {

        const tarjeta = document.createElement("div");
        tarjeta.className = "reporte";

        const titulo = document.createElement("h3");
        titulo.textContent = `Reporte #${index + 1} - Laboratorio ${reporte.laboratorio}`;

        tarjeta.appendChild(titulo);

        reporte.problemas.forEach(problema => {

            const p = document.createElement("p");

            p.textContent =
                `${problema.cantidad} computadora(s): ${problema.tipo}`;

            tarjeta.appendChild(p);

        });

        const fecha = document.createElement("p");
        fecha.textContent = "Fecha: " + reporte.fecha;
        tarjeta.appendChild(fecha);

        const estado = document.createElement("p");
        estado.textContent = "Estado: " + reporte.estado;
        tarjeta.appendChild(estado);

        contenedorLab.appendChild(tarjeta);

    });


    contenedorIncidentes.innerHTML =
        "<h3>Incidentes registrados</h3>";

    reportesIncidentes.forEach((reporte, index) => {

        const tarjeta = document.createElement("div");
        tarjeta.className = "reporte";

        const titulo = document.createElement("h3");

        titulo.textContent = `Incidente #${index + 1}`;

        tarjeta.appendChild(titulo);

        const agregarTexto = (texto) => {

            const p = document.createElement("p");
            p.textContent = texto;
            tarjeta.appendChild(p);

        };

        agregarTexto("Reportó: " + reporte.reportante);

        agregarTexto("¿Fue testigo?: " + reporte.fueTestigo);

        agregarTexto("Testimonio: " + reporte.testimonio);

        agregarTexto("Descripción: " + reporte.descripcion);

        agregarTexto("Personas involucradas:");

        reporte.involucrados.forEach(persona => {

            agregarTexto(
                `${persona.nombre} - Grado: ${persona.grado} - Grupo: ${persona.grupo}`
            );

        });

        agregarTexto("Fecha: " + reporte.fecha);

        agregarTexto("Estado: " + reporte.estado);

        contenedorIncidentes.appendChild(tarjeta);

    });

}


// Mostrar reportes guardados al abrir la página
mostrarReportesEspeciales();
