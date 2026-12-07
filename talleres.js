const diasLaborables = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];

const talleres = [
  {
    nombre: "Taller de teatro", categoria: "Artes escénicas", responsable: "Juan Carlos Ramírez Emiliano", verbo: "Imparte",
    horarios: [
      { dias: ["Jueves"], texto: "Jueves · 10:40 a. m.–2:00 p. m." },
      { dias: ["Viernes"], texto: "Viernes · 10:40 a. m.–12:20 p. m." }
    ], lugar: "Biblioteca"
  },
  {
    nombre: "Club de robótica", categoria: "Tecnología", responsable: "Zenaida Erika García", verbo: "Imparte",
    horarios: [{ dias: ["Martes"], texto: "Martes · 1:00–3:00 p. m." }], lugar: "Laboratorio K-6"
  },
  {
    nombre: "Club de lectura", categoria: "Lectura y escritura", responsable: "Martha Patricia Morales", verbo: "Coordina",
    horarios: [{ dias: ["Lunes", "Martes", "Miércoles"], texto: "Lunes a miércoles · 2:00–3:00 p. m." }], lugar: "Edificio C · Club de lectura"
  },
  {
    nombre: "Taller de creación literaria", categoria: "Lectura y escritura", responsable: "Yolanda Estrada Martínez y Ma. Guadalupe Ortega Durán", verbo: "Coordinan",
    horarios: [
      { dias: ["Lunes"], texto: "Lunes · 2:00–2:50 p. m." },
      { dias: ["Viernes"], texto: "Viernes · 10:30–11:30 a. m." }
    ], lugar: "Edificio C · Planta baja"
  },
  {
    nombre: "Taller de dibujo", categoria: "Artes visuales", responsable: "Heder Octavio Sánchez Soria", verbo: "Imparte",
    horarios: [{ dias: ["Miércoles"], texto: "Miércoles · 1:00–3:00 p. m." }], lugar: "Salón I-7"
  },
  {
    nombre: "Taller de creación de contenido", categoria: "Comunicación", responsable: "Daniel Fernández Álvarez", verbo: "Imparte",
    horarios: [{ dias: diasLaborables, texto: "Lunes a viernes · 1:00–3:00 p. m." }], lugar: "Salón A-4"
  },
  {
    nombre: "Banda de guerra", categoria: "Música y ceremonia", responsable: "Diego Isaac Rosas Valdéz", verbo: "Imparte",
    horarios: [{ dias: ["Lunes", "Miércoles", "Viernes"], texto: "Lunes, miércoles y viernes · 1:00–3:00 p. m." }], lugar: "Explanada del mural"
  },
  {
    nombre: "Escolta de bandera", categoria: "Ceremonia", responsable: "Verónica Díaz Cano", verbo: "Imparte",
    horarios: [{ dias: ["Viernes"], texto: "Viernes · 3:00–5:00 p. m." }], lugar: "Por confirmar"
  },
  {
    nombre: "Coro", categoria: "Música y canto", responsable: "Verónica Díaz Cano", verbo: "Imparte",
    horarios: [
      { dias: ["Miércoles", "Jueves"], texto: "Miércoles y jueves · 1:00–3:00 p. m." },
      { dias: ["Viernes"], texto: "Viernes · 4:00–5:00 p. m." }
    ], lugar: "Explanada del mural"
  },
  {
    nombre: "Atletismo", categoria: "Deportes", responsable: "Arturo Enciso del Toro", verbo: "Imparte",
    horarios: [{ dias: ["Lunes", "Miércoles", "Viernes"], texto: "Lunes, miércoles y viernes · 6:00–7:00 a. m." }], lugar: "Explanada del mural"
  },
  {
    nombre: "Equipo de porristas", categoria: "Deportes", responsable: "María Teresa Gutiérrez Obscura", verbo: "Imparte",
    horarios: [{ dias: ["Martes", "Miércoles", "Jueves"], texto: "Martes a jueves · 2:00–3:00 p. m." }], lugar: "Áreas verdes detrás del edificio A"
  },
  {
    nombre: "Taller de fotografía", categoria: "Artes visuales", responsable: "Mario Alejandro Téllez Ortega", verbo: "Imparte",
    horarios: [{ dias: ["Miércoles"], texto: "Miércoles · 1:00–3:00 p. m." }], lugar: "Salón A-1"
  },
  {
    nombre: "Equipo de danza", categoria: "Danza", responsable: "Luis Bonilla", verbo: "Imparte",
    horarios: [{ dias: diasLaborables, texto: "Lunes a viernes · 1:00–3:00 p. m." }], lugar: "Edificio D · Salón de danza"
  },
  {
    nombre: "Equipo de básquetbol", categoria: "Deportes", responsable: "José Vera Martínez", verbo: "Imparte",
    horarios: [{ dias: ["Martes", "Jueves"], texto: "Martes y jueves · 2:00–3:00 p. m." }], lugar: "Canchas de fútbol"
  },
  {
    nombre: "Equipo de fútbol americano", categoria: "Deportes", responsable: "Ricardo Ramírez", verbo: "Imparte",
    horarios: [{ dias: diasLaborables, texto: "Lunes a viernes · 2:00–4:00 p. m." }], lugar: "Al lado del edificio G"
  },
  {
    nombre: "Taller de música y canto", categoria: "Música y canto", responsable: "Jesús Carlos Contreras", verbo: "Imparte",
    horarios: [{ dias: ["Lunes", "Martes", "Miércoles", "Jueves"], texto: "Lunes a jueves · 1:00–3:00 p. m." }], lugar: "Edificio B · Sala de lectura"
  },
  {
    nombre: "Taller de ajedrez", categoria: "Juegos y estrategia", responsable: "Luz Fernanda Campos Álvarez", verbo: "Imparte",
    horarios: [], lugar: "Salón I-4"
  },
  {
    nombre: "Equipo de fútbol soccer", categoria: "Deportes", responsable: "Antonio Vera Cruz", verbo: "Imparte",
    horarios: [{ dias: ["Lunes", "Miércoles", "Viernes"], texto: "Lunes, miércoles y viernes · 2:00–3:00 p. m." }], lugar: "Canchas de fútbol"
  }
];

const campoBusqueda = document.querySelector("#buscar-taller");
const filtroDia = document.querySelector("#filtrar-dia");
const cantidadTalleres = document.querySelector("#cantidad-talleres");
const listaTalleres = document.querySelector("#lista-talleres");

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function crearTarjeta(taller) {
  const horarios = taller.horarios.length
    ? `<ul class="lista-horarios">${taller.horarios.map((horario) => `<li>${horario.texto}</li>`).join("")}</ul>`
    : `<span class="pendiente">Horario por confirmar</span>`;

  const claseLugar = taller.lugar === "Por confirmar" ? "pendiente" : "";

  return `
    <article class="tarjeta-taller">
      <span class="tarjeta-categoria">${taller.categoria}</span>
      <h2>${taller.nombre}</h2>
      <dl class="detalle-taller">
        <div><dt>Horario</dt><dd>${horarios}</dd></div>
        <div><dt>${taller.verbo}</dt><dd>${taller.responsable}</dd></div>
        <div><dt>Lugar</dt><dd class="${claseLugar}">${taller.lugar}</dd></div>
      </dl>
    </article>`;
}

function mostrarTalleres() {
  const consulta = normalizar(campoBusqueda.value);
  const diaElegido = filtroDia.value;
  const talleresVisibles = talleres.filter((taller) => {
    const textoCompleto = normalizar([
      taller.nombre,
      taller.categoria,
      taller.responsable,
      taller.lugar,
      ...taller.horarios.map((horario) => horario.texto)
    ].join(" "));
    const coincideTexto = !consulta || textoCompleto.includes(consulta);
    const coincideDia = diaElegido === "todos" || taller.horarios.some((horario) => horario.dias.includes(diaElegido));
    return coincideTexto && coincideDia;
  });

  cantidadTalleres.textContent = `Mostrando ${talleresVisibles.length} de ${talleres.length} actividades`;
  listaTalleres.innerHTML = talleresVisibles.length
    ? talleresVisibles.map(crearTarjeta).join("")
    : `<p class="sin-resultados">No encontré actividades con esos criterios.</p>`;
}

campoBusqueda.addEventListener("input", mostrarTalleres);
filtroDia.addEventListener("change", mostrarTalleres);
mostrarTalleres();
