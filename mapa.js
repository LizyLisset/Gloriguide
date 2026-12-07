/*
 * Croquis interactivo del CETis 54.
 * Cada edificio contiene su posición en el plantel y el acomodo de sus espacios
 * por planta. Las filas de espacios conservan la distribución del croquis.
 */

const edificios = [
  {
    id: "A", nombre: "Edificio A", tipo: "Biblioteca y servicios", x: 455, y: 610, ancho: 380, alto: 190,
    ladoRotuloPlanta: "izquierda",
    plantas: [
      {
        nombre: "Segundo piso",
        filas: [["A-4", "Servicios administrativos", "Servicios docentes", null, "Laboratorio A-1"]],
        proporciones: [[0.9, 1.05, 1.05, 0.22, 1.35]]
      },
      {
        nombre: "Primer piso",
        filas: [["Dirección y subdirección", "Servicios escolares", "Contraloría", null, "Academia de investigación", "Servicio social"]],
        proporciones: [[1.15, 1, 0.85, 0.2, 0.85, 0.7]]
      },
      {
        nombre: "Planta baja",
        filas: [["Biblioteca", "Soporte técnico", "Reloj checador", null, "Auditorio A-2"]],
        proporciones: [[1.55, 0.55, 0.55, 0.22, 1.2]]
      }
    ]
  },
  {
    id: "J", nombre: "Edificio J", tipo: "CAED", x: 340, y: 458, ancho: 155, alto: 116,
    plantas: [{ nombre: "Planta única", filas: [["CAED"]] }]
  },
  {
    id: "B", nombre: "Edificio B", tipo: "Laboratorios y aulas", x: 525, y: 400, ancho: 340, alto: 148,
    ladoRotuloPlanta: "derecha",
    plantas: [
      {
        nombre: "Planta alta",
        filas: [["Laboratorio B-4", "Laboratorio B-5", null, "B-2", "B-1"]],
        proporciones: [[1, 1.25, 0.2, 0.8, 0.8]]
      },
      {
        nombre: "Planta baja",
        filas: [["B-7", "Sala de lectura", null, "Sala de juntas", "Baños de hombres"]],
        proporciones: [[0.9, 1.55, 0.2, 0.85, 0.75]]
      }
    ]
  },
  {
    id: "C", nombre: "Edificio C", tipo: "Aulas y servicios", x: 610, y: 170, ancho: 265, alto: 150,
    ladoRotuloPlanta: "derecha",
    plantas: [
      { nombre: "Segundo piso", filas: [["C-4", "C-3", null, "C-2", "C-1"]], proporciones: [[1, 1, 0.2, 1, 1]] },
      { nombre: "Primer piso", filas: [["C-8", "C-7", null, "C-6", "C-5"]], proporciones: [[1, 1, 0.2, 1, 1]] },
      {
        nombre: "Planta baja",
        filas: [["C-11 · Consultorio médico", "C-10", "Prefectura", null, "Sala confort", "Club de lectura"]],
        proporciones: [[1.2, 0.8, 0.55, 0.2, 1, 1]]
      }
    ]
  },
  {
    id: "D", nombre: "Edificio D", tipo: "Servicios", x: 445, y: 165, ancho: 90, alto: 156,
    plantas: [{ nombre: "Planta única", filas: [["D-1 · Danza"], ["D-2 · Prefectura del turno matutino"], ["Baños de mujeres"], ["Cuarto de servicio"]] }]
  },
  {
    id: "G", nombre: "Edificio G", tipo: "Aulas", x: 850, y: 630, ancho: 280, alto: 170,
    ladoRotuloPlanta: "derecha",
    plantas: [
      { nombre: "Planta alta", filas: [["G-5", "G-4", "G-3", "G-2", "G-1", "Baños"]] },
      { nombre: "Planta baja", filas: [["G-10", "G-9", "G-8", "G-7", "G-6", "Baños"]] }
    ]
  },
  {
    id: "H", nombre: "Edificio H", tipo: "Laboratorios · una planta", x: 1050, y: 440, ancho: 120, alto: 140,
    plantas: [{
      nombre: "Planta única",
      filas: [["H-1 · Laboratorio general", null, "H-2 · Laboratorio"], [null, "H-3 · Laboratorio de cómputo", null]],
      proporciones: [[1.2, 0.2, 1.2], [1, 1.2, 1]]
    }]
  },
  {
    id: "I", nombre: "Edificio I", tipo: "Aulas", x: 20, y: 458, ancho: 260, alto: 116,
    ladoRotuloPlanta: "derecha",
    plantas: [
      {
        nombre: "Planta alta",
        filas: [["I-4", "I-3", null, "I-2", "I-1"]],
        proporciones: [[1, 1, 0.2, 1, 1]]
      },
      {
        nombre: "Planta baja",
        filas: [["I-7", "I-6", null, "I-5", "Baños"]],
        proporciones: [[1, 1, 0.2, 1, 0.8]]
      }
    ]
  },
  {
    id: "E", nombre: "Edificio E", tipo: "Aulas y servicios generales", x: 20, y: 320, ancho: 260, alto: 112,
    ladoRotuloPlanta: "derecha",
    plantas: [
      {
        nombre: "Planta alta",
        filas: [["E-4", "E-3", null, "E-2", "E-1"]],
        proporciones: [[1, 1, 0.2, 1, 1]]
      },
      {
        nombre: "Planta baja",
        filas: [["Baños de mujeres", "Deportes", "E-7", null, "E-6", "E-5"]],
        proporciones: [[0.55, 0.55, 1, 0.2, 1, 1]]
      }
    ]
  },
  {
    id: "F", nombre: "Edificio F", tipo: "Aulas y baños", x: 20, y: 185, ancho: 260, alto: 112,
    ladoRotuloPlanta: "derecha",
    plantas: [
      {
        nombre: "Planta alta",
        filas: [["F-4", "F-3", null, "F-2", "F-1"]],
        proporciones: [[1, 1, 0.2, 1, 1]]
      },
      {
        nombre: "Planta baja",
        filas: [["Baños mujeres", "Baños hombres", null, "F-6", "F-5"]],
        proporciones: [[0.7, 0.7, 0.2, 1, 1]]
      }
    ]
  },
  {
    id: "K", nombre: "Edificio K", tipo: "Laboratorios", x: 20, y: 665, ancho: 260, alto: 138,
    ladoRotuloPlanta: "derecha",
    plantas: [
      {
        nombre: "Planta alta",
        filas: [["Sala de maestros", "Orientación educativa", null, "K-6 · Laboratorio de cómputo"]],
        proporciones: [[0.8, 1.2, 0.2, 1.3]]
      },
      {
        nombre: "Planta baja",
        filas: [["K-8 · Laboratorio", "Sala de presidentes de academia", null, "K-7 · Laboratorio"]],
        proporciones: [[1.2, 1, 0.2, 1.2]]
      }
    ]
  },
  {
    id: "CAF", nombre: "Cafetería", tipo: "Servicio escolar", x: 345, y: 265, ancho: 58, alto: 105,
    ocultarNombre: true,
    rotarEtiqueta: -55,
    plantas: [{ nombre: "Planta única", filas: [["Cafetería"]] }]
  }
];

const mapa = document.querySelector("#mapa-plantel");
const contenidoCroquis = crearElementoSvg("g");
const marcoMapa = document.querySelector("#marco-mapa");
const panelEdificio = document.querySelector("#panel-edificio");
const campoBusqueda = document.querySelector("#busqueda-ubicacion");
const mensajeBusqueda = document.querySelector("#mensaje-busqueda");

const vistaInicial = { x: 0, y: 0, ancho: 1200, alto: 840 };
let vista = { ...vistaInicial };
let edificioActivo = null;
let plantaActiva = 0;
let espacioActivo = "";
let arrastre = null;
let seMovioElMapa = false;

function crearElementoSvg(nombre, atributos = {}) {
  const elemento = document.createElementNS("http://www.w3.org/2000/svg", nombre);
  Object.entries(atributos).forEach(([clave, valor]) => elemento.setAttribute(clave, valor));
  return elemento;
}

function crearCroquis() {
  const definiciones = crearElementoSvg("defs");
  definiciones.innerHTML = `
    <marker id="flecha-vino" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#4E0707"></path>
    </marker>
    <pattern id="textura-fondo" width="30" height="30" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#d4cccc"></circle>
    </pattern>`;
  mapa.append(definiciones);

  mapa.append(contenidoCroquis);
  contenidoCroquis.append(crearElementoSvg("rect", { x: 0, y: 0, width: 1200, height: 840, class: "fondo-croquis" }));
  contenidoCroquis.append(crearElementoSvg("rect", { x: 0, y: 0, width: 1200, height: 840, fill: "url(#textura-fondo)" }));
  contenidoCroquis.append(crearElementoSvg("rect", { x: 14, y: 12, width: 1172, height: 816, rx: 4, class: "limite-plantel" }));

  // Puente vehicular en la parte superior, como aparece en el croquis.
  contenidoCroquis.append(crearElementoSvg("path", { d: "M 150 105 H 1080", class: "andador" }));
  agregarTextoMapa("PUENTE VEHICULAR", 615, 110, "rotulo-vial");

  // Acceso del estacionamiento arriba del edificio F, debajo del puente vehicular.
  agregarTextoMapa("ENTRADA ESTACIONAMIENTO", 24, 137, "rotulo-entrada");
  contenidoCroquis.append(crearElementoSvg("path", { d: "M 24 151 H 285", class: "flecha-entrada" }));

  // La entrada principal pasa entre I y K y apunta hacia el edificio A.
  contenidoCroquis.append(crearElementoSvg("path", { d: "M 14 610 H 455", class: "andador" }));
  contenidoCroquis.append(crearElementoSvg("path", { d: "M 18 610 H 438", class: "flecha-entrada" }));
  agregarTextoMapa("ENTRADA PRINCIPAL", 225, 602, "rotulo-entrada entrada-principal-centro");

  edificios.forEach((edificio) => contenidoCroquis.append(crearBloqueEdificio(edificio)));
}

function agregarTextoMapa(texto, x, y, clase) {
  const etiqueta = crearElementoSvg("text", { x, y, class: clase });
  etiqueta.textContent = texto;
  contenidoCroquis.append(etiqueta);
}

function crearBloqueEdificio(edificio) {
  const grupo = crearElementoSvg("g", {
    class: "edificio",
    transform: edificio.rotacion
      ? `translate(${edificio.x} ${edificio.y}) rotate(${edificio.rotacion} ${edificio.ancho / 2} ${edificio.alto / 2})`
      : `translate(${edificio.x} ${edificio.y})`,
    tabindex: "0",
    role: "group",
    "aria-label": `${edificio.nombre}, ${edificio.tipo}`,
    "data-edificio": edificio.id
  });

  if (!edificio.ocultarNombre) {
    const nombre = crearElementoSvg("text", {
      x: edificio.ancho / 2, y: -6, class: "nombre-edificio"
    });
    nombre.textContent = edificio.nombre;
    grupo.append(nombre);
  }

  const contorno = crearElementoSvg("rect", {
    x: 0, y: 0, width: edificio.ancho, height: edificio.alto, class: "cuerpo-edificio"
  });
  grupo.append(contorno);

  const altoPlanta = edificio.alto / edificio.plantas.length;
  edificio.plantas.forEach((planta, indicePlanta) => {
    const yInicioPlanta = indicePlanta * altoPlanta;
    const altoFila = altoPlanta / planta.filas.length;

    planta.filas.forEach((fila, indiceFila) => {
      const proporciones = planta.proporciones?.[indiceFila] || fila.map(() => 1);
      const sumaProporciones = proporciones.reduce((total, proporcion) => total + proporcion, 0);
      const y = yInicioPlanta + indiceFila * altoFila;
      let x = 0;

      fila.forEach((espacio, indiceEspacio) => {
        const anchoCelda = edificio.ancho * proporciones[indiceEspacio] / sumaProporciones;
        if (!espacio) {
          grupo.append(crearElementoSvg("rect", {
            x, y, width: anchoCelda, height: altoFila, class: "pasillo-mapa"
          }));
          [1, 2].forEach((numeroEscalon) => {
            const yEscalon = y + altoFila * numeroEscalon / 3;
            grupo.append(crearElementoSvg("line", {
              x1: x + 3, y1: yEscalon, x2: x + anchoCelda - 3, y2: yEscalon,
              class: "linea-escalera"
            }));
          });
          x += anchoCelda;
          return;
        }

        const celda = crearElementoSvg("rect", {
          x, y, width: anchoCelda, height: altoFila,
          class: "celda-mapa",
          tabindex: "0",
          role: "button",
          "data-planta": indicePlanta,
          "data-espacio": espacio,
          "aria-label": `${espacio}, ${edificio.nombre}, ${planta.nombre}`
        });
        grupo.append(celda);

        const textoVisible = abreviarEspacio(espacio);
        const etiqueta = crearElementoSvg("text", {
          x: x + anchoCelda / 2,
          y: y + altoFila / 2 + 3,
          class: "texto-celda-mapa",
          transform: edificio.rotarEtiqueta
            ? `rotate(${edificio.rotarEtiqueta} ${x + anchoCelda / 2} ${y + altoFila / 2})`
            : "",
          "textLength": Math.max(10, Math.min(anchoCelda - 4, textoVisible.length * 5.5)),
          "lengthAdjust": "spacingAndGlyphs"
        });
        etiqueta.textContent = textoVisible;
        grupo.append(etiqueta);
        x += anchoCelda;
      });
    });

    if (indicePlanta < edificio.plantas.length - 1) {
      grupo.append(crearElementoSvg("line", {
        x1: 0, y1: (indicePlanta + 1) * altoPlanta, x2: edificio.ancho,
        y2: (indicePlanta + 1) * altoPlanta, class: "division-planta"
      }));
    }

    // El croquis identifica Planta Alta y Planta Baja junto a cada edificio.
    if (edificio.plantas.length > 1) {
      const rotuloDerecha = edificio.ladoRotuloPlanta === "derecha";
      const rotuloPlanta = crearElementoSvg("text", {
        x: rotuloDerecha ? edificio.ancho + 6 : -6,
        y: yInicioPlanta + altoPlanta / 2 + 2,
        class: `rotulo-planta-mapa ${rotuloDerecha ? "al-lado-derecho" : ""}`
      });
      rotuloPlanta.textContent = planta.nombre.replace("Planta ", "");
      grupo.append(rotuloPlanta);
    }
  });

  // El contorno mantiene la silueta completa por encima de las celdas.
  grupo.append(crearElementoSvg("rect", {
    x: 0, y: 0, width: edificio.ancho, height: edificio.alto, class: "contorno-superior"
  }));

  grupo.addEventListener("keydown", (evento) => {
    if (evento.key !== "Enter" && evento.key !== " ") return;
    evento.preventDefault();
    const celda = evento.target.closest(".celda-mapa");
    if (celda) {
      seleccionarEdificio(edificio.id, true, celda.dataset.espacio, Number(celda.dataset.planta));
    } else {
      seleccionarEdificio(edificio.id, true);
    }
  });
  return grupo;
}

function abreviarEspacio(espacio) {
  const clave = espacio.match(/[A-Z]-\d+/i);
  if (compararTexto(espacio).includes("prefectura")) {
    return clave ? `${clave[0].toUpperCase()} PREF.` : "PREFECTURA";
  }
  if (clave) return clave[0].toUpperCase();
  const texto = compararTexto(espacio);
  if (texto.includes("laboratorio")) return "LAB.";
  if (texto.includes("baño")) return "BAÑOS";
  if (texto.includes("biblioteca")) return "BIBL.";
  if (texto.includes("presidentes")) return "PRESID.";
  if (texto.includes("servicios")) return "SERV.";
  if (texto.includes("dirección")) return "DIREC.";
  if (texto.includes("contraloría")) return "CONTRAL.";
  if (texto.includes("academia")) return "ACADEMIA";
  if (texto.includes("papelería")) return "PAPEL.";
  if (texto.includes("lectura")) return "LECTURA";
  if (texto.includes("confort")) return "CONFORT";
  if (texto.includes("consultorio")) return "CONSULT.";
  if (texto.includes("prefectura")) return "PREF.";
  if (texto.includes("maestros")) return "MAESTROS";
  if (texto.includes("orientación")) return "ORIENT.";
  if (texto.includes("auditorio")) return "AUDIT.";
  if (texto.includes("soporte")) return "SOPORTE";
  if (texto.includes("reloj")) return "RELOJ";
  if (texto.includes("club")) return "CLUB LECT.";
  if (texto.includes("sala de juntas")) return "JUNTAS";
  if (texto.includes("caed")) return "CAED";
  if (texto.includes("cómputo")) return "CÓMPUTO";
  if (texto.includes("cafeteria")) return "CAFETERÍA";
  if (texto.includes("cuarto de servicio")) return "SERVICIO";
  return espacio.length > 9 ? `${espacio.slice(0, 8)}.` : espacio.toUpperCase();
}

function actualizarVista() {
  const maximoX = vistaInicial.x + vistaInicial.ancho - vista.ancho;
  const maximoY = vistaInicial.y + vistaInicial.alto - vista.alto;
  vista.x = Math.min(maximoX, Math.max(vistaInicial.x, vista.x));
  vista.y = Math.min(maximoY, Math.max(vistaInicial.y, vista.y));
  mapa.setAttribute("viewBox", `${vista.x} ${vista.y} ${vista.ancho} ${vista.alto}`);
}

function acercar(factor) {
  const centroX = vista.x + vista.ancho / 2;
  const centroY = vista.y + vista.alto / 2;
  const anchoMinimo = 360;
  const nuevoAncho = Math.min(vistaInicial.ancho, Math.max(anchoMinimo, vista.ancho * factor));
  const nuevoAlto = nuevoAncho * (vistaInicial.alto / vistaInicial.ancho);
  vista = { x: centroX - nuevoAncho / 2, y: centroY - nuevoAlto / 2, ancho: nuevoAncho, alto: nuevoAlto };
  actualizarVista();
}

function mostrarTodo() {
  vista = { ...vistaInicial };
  actualizarVista();
}

function enfocarEdificio(edificio) {
  const margen = 100;
  const ancho = Math.min(vistaInicial.ancho, edificio.ancho + margen * 2);
  const alto = ancho * (vistaInicial.alto / vistaInicial.ancho);
  const centroX = edificio.x + edificio.ancho / 2;
  const centroY = edificio.y + edificio.alto / 2;
  vista = { x: centroX - ancho / 2, y: centroY - alto / 2, ancho, alto };
  actualizarVista();
}

function seleccionarEdificio(id, enfocar = false, espacioBuscado = "", plantaSolicitada = -1) {
  edificioActivo = edificios.find((edificio) => edificio.id === id) || null;
  if (!edificioActivo) return;

  mapa.querySelector(".edificio.seleccionado")?.classList.remove("seleccionado");
  mapa.querySelector(".celda-mapa.espacio-seleccionado")?.classList.remove("espacio-seleccionado");
  mapa.querySelector(`[data-edificio="${id}"]`)?.classList.add("seleccionado");
  espacioActivo = espacioBuscado;
  const celdaSeleccionada = espacioBuscado
    ? [...mapa.querySelectorAll(`[data-edificio="${id}"] .celda-mapa`)].find((celda) =>
      compararTexto(celda.dataset.espacio) === compararTexto(espacioBuscado))
    : null;
  celdaSeleccionada?.classList.add("espacio-seleccionado");
  const indice = plantaSolicitada >= 0
    ? plantaSolicitada
    : espacioBuscado
    ? edificioActivo.plantas.findIndex((planta) => planta.filas.flat().filter(Boolean).some((espacio) =>
      compararTexto(espacio).includes(compararTexto(espacioBuscado))))
    : -1;
  plantaActiva = indice >= 0 && indice < edificioActivo.plantas.length ? indice : 0;
  dibujarPanelEdificio();
  if (enfocar) enfocarEdificio(edificioActivo);
}

function dibujarPanelEdificio() {
  if (!edificioActivo) return;
  const planta = edificioActivo.plantas[plantaActiva];
  const botonesPlanta = edificioActivo.plantas.map((elemento, indice) => `
    <button class="pestana-planta ${indice === plantaActiva ? "activa" : ""}"
            type="button" data-planta="${indice}" aria-pressed="${indice === plantaActiva}">
      ${elemento.nombre}
    </button>`).join("");
  const filasPlano = planta.filas.map((fila) => {
    const espacios = fila.filter(Boolean);
    return `
    <div class="fila-plano" style="--cantidad-celdas:${espacios.length}">
      ${espacios.map((espacio) => `
        <button class="celda-plano ${compararTexto(espacio) === compararTexto(espacioActivo) ? "espacio-seleccionado" : ""}"
                type="button" data-espacio="${espacio}"
                aria-pressed="${compararTexto(espacio) === compararTexto(espacioActivo)}">
          ${espacio}
        </button>`).join("")}
    </div>`;
  }).join("");

  panelEdificio.innerHTML = `
    <div class="detalle-cabecera">
      <span class="etiqueta-tipo">${edificioActivo.tipo}</span>
      <h2>${edificioActivo.nombre}</h2>
      <p>Selecciona una planta y después un salón o espacio del plano.</p>
    </div>
    <div class="pestanas-planta" role="tablist" aria-label="Plantas de ${edificioActivo.nombre}">${botonesPlanta}</div>
    <p class="rotulo-planta">${planta.nombre}</p>
    <div class="mini-plano" aria-label="Distribución de espacios de ${planta.nombre}">${filasPlano}</div>
    <p class="nota-salon">${espacioActivo ? `Seleccionado: ${espacioActivo} · ${planta.nombre}.` : "Toca una celda para ubicar el espacio."}</p>`;

  panelEdificio.querySelectorAll("[data-planta]").forEach((boton) => {
    boton.addEventListener("click", () => {
      plantaActiva = Number(boton.dataset.planta);
      espacioActivo = "";
      mapa.querySelector(".celda-mapa.espacio-seleccionado")?.classList.remove("espacio-seleccionado");
      dibujarPanelEdificio();
    });
  });
  panelEdificio.querySelectorAll("[data-espacio]").forEach((boton) => {
    boton.addEventListener("click", () => {
      espacioActivo = boton.dataset.espacio;
      mapa.querySelector(".celda-mapa.espacio-seleccionado")?.classList.remove("espacio-seleccionado");
      [...mapa.querySelectorAll(`[data-edificio="${edificioActivo.id}"] .celda-mapa`)]
        .find((celda) => compararTexto(celda.dataset.espacio) === compararTexto(espacioActivo))
        ?.classList.add("espacio-seleccionado");
      dibujarPanelEdificio();
      mensajeBusqueda.textContent = `${espacioActivo} · ${edificioActivo.nombre} · ${edificioActivo.plantas[plantaActiva].nombre}.`;
    });
  });
}

function compararTexto(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function buscarUbicacion(consulta) {
  const texto = compararTexto(consulta);
  if (!texto) {
    mensajeBusqueda.textContent = "";
    return;
  }

  const coincidencia = edificios.flatMap((edificio) => edificio.plantas.flatMap((planta, indicePlanta) =>
    planta.filas.flat().filter(Boolean).map((espacio) => ({ edificio, indicePlanta, espacio }))
  )).find((elemento) => compararTexto(elemento.espacio).includes(texto));
  const edificio = edificios.find((elemento) =>
    compararTexto(elemento.nombre).includes(texto) || compararTexto(elemento.id) === texto
  );
  const resultado = coincidencia || (edificio ? { edificio, espacio: "", indicePlanta: 0 } : null);

  if (!resultado) {
    mensajeBusqueda.textContent = "No encontré ese espacio. Revisa la clave o busca por edificio.";
    return;
  }
  seleccionarEdificio(resultado.edificio.id, true, resultado.espacio, resultado.indicePlanta);
  mensajeBusqueda.textContent = resultado.espacio
    ? `Ubicación: ${resultado.espacio} · ${resultado.edificio.nombre} · ${resultado.edificio.plantas[resultado.indicePlanta].nombre}.`
    : `${resultado.edificio.nombre} seleccionado.`;
}

// Arrastrar con mouse o dedo recorre el croquis del plantel.
mapa.addEventListener("pointerdown", (evento) => {
  const edificioPresionado = evento.target.closest(".edificio");
  arrastre = {
    x: evento.clientX, y: evento.clientY, vistaX: vista.x, vistaY: vista.y,
    edificioId: edificioPresionado?.dataset.edificio || "",
    espacio: evento.target.closest(".celda-mapa")?.dataset.espacio || "",
    indicePlanta: Number(evento.target.closest(".celda-mapa")?.dataset.planta ?? -1)
  };
  seMovioElMapa = false;
  marcoMapa.classList.add("moviendo");
  mapa.setPointerCapture(evento.pointerId);
});

mapa.addEventListener("pointermove", (evento) => {
  if (!arrastre) return;
  const rectangulo = mapa.getBoundingClientRect();
  const desplazamientoX = evento.clientX - arrastre.x;
  const desplazamientoY = evento.clientY - arrastre.y;
  if (Math.abs(desplazamientoX) + Math.abs(desplazamientoY) > 4) seMovioElMapa = true;
  const escalaPantalla = Math.min(rectangulo.width / vista.ancho, rectangulo.height / vista.alto);
  vista.x = arrastre.vistaX - desplazamientoX / escalaPantalla;
  vista.y = arrastre.vistaY - desplazamientoY / escalaPantalla;
  actualizarVista();
});

function finalizarArrastre() {
  arrastre = null;
  marcoMapa.classList.remove("moviendo");
  window.setTimeout(() => { seMovioElMapa = false; }, 0);
}

mapa.addEventListener("pointerup", () => {
  const seleccion = arrastre;
  if (seleccion?.edificioId && !seMovioElMapa) {
    seleccionarEdificio(seleccion.edificioId, true, seleccion.espacio, seleccion.indicePlanta);
  }
  finalizarArrastre();
});
mapa.addEventListener("pointercancel", finalizarArrastre);

// La rueda del mouse y los botones acercan o alejan el plano.
mapa.addEventListener("wheel", (evento) => {
  evento.preventDefault();
  acercar(evento.deltaY < 0 ? 0.85 : 1.18);
}, { passive: false });

document.querySelector("#acercar-mapa").addEventListener("click", () => acercar(0.8));
document.querySelector("#alejar-mapa").addEventListener("click", () => acercar(1.25));
document.querySelector("#restablecer-mapa").addEventListener("click", mostrarTodo);
campoBusqueda.addEventListener("input", () => buscarUbicacion(campoBusqueda.value));

crearCroquis();
actualizarVista();
