const enlacesGloriguide = [
  { id: "home", nombre: "Home", icono: "home", ruta: "inicio.html" },
  { id: "mapa", nombre: "Mapa", icono: "map", ruta: "mapa.html" },
  { id: "organizador", nombre: "Organizador", icono: "equalizer", ruta: "organizador.html" },
  { id: "cafeteria", nombre: "Cafetería", icono: "takeout_dining_2", ruta: "cooperativa.html" },
  { id: "reportes", nombre: "Reportes", icono: "report", ruta: "reportes.html" }
];

document.querySelectorAll("[data-gloriguide-nav]").forEach((contenedor) => {
  const seccionActiva = contenedor.dataset.seccion || "";
  const etiquetaInicio = "inicio.html";
  const logoCetis = "Logo_Cetis.jpg";
  const logoSitio = "gloriguide-logo.svg";

  contenedor.innerHTML = `
    <nav class="gloriguide-nav" aria-label="Navegación principal de Gloriguide">
      <div class="gloriguide-marcas">
        <a class="gloriguide-logo-link" href="${etiquetaInicio}" aria-label="Ir a Home de Gloriguide">
          <img class="gloriguide-logo-cetis" src="${logoCetis}" alt="Logo CETis 54">
        </a>
        <a class="gloriguide-logo-link" href="${etiquetaInicio}" aria-label="Ir a Home de Gloriguide">
          <img class="gloriguide-logo-sitio" src="${logoSitio}" alt="Logo Gloriguide">
        </a>
      </div>
      <div class="gloriguide-links">
        ${enlacesGloriguide.map((enlace) => `
          <a class="gloriguide-link" href="${enlace.ruta}"
             ${enlace.id === seccionActiva ? 'aria-current="page"' : ""}>
            <span class="material-symbols-outlined" aria-hidden="true">${enlace.icono}</span>
            <span>${enlace.nombre}</span>
          </a>`).join("")}
      </div>
    </nav>`;
});
