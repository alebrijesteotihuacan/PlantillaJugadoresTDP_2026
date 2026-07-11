/* ============================================
   ALEBRIJES TEOTIHUACÁN TDP - PLANTILLA JS
   ============================================ */

const players = [
  { nombre: "Abdiel Monroy García", anio: 2008, posicion: "MC", categoria: "MEDIANO", foto: "Abdiel_Monroy_Garcia_2008_MC_MEDIANO.jpg" },
  { nombre: "Alexander Villanueva Huerta", anio: 2009, posicion: "DEF-CEN", categoria: "MENOR", foto: "Alexander_Villanueva_Huerta_2009_DEF-CEN_MENOR.jpg" },
  { nombre: "Brandon Moya", anio: null, posicion: "SIN POSICIÓN", categoria: "SIN CATEGORÍA", foto: null },
  { nombre: "Gustavo Emeterio", anio: null, posicion: "SIN POSICIÓN", categoria: "SIN CATEGORÍA", foto: null },
  { nombre: "Ángel López", anio: null, posicion: "SIN POSICIÓN", categoria: "SIN CATEGORÍA", foto: null },
  { nombre: "Miguel Zamudio", anio: null, posicion: "SIN POSICIÓN", categoria: "SIN CATEGORÍA", foto: null },
  { nombre: "José Miguel", anio: null, posicion: "SIN POSICIÓN", categoria: "SIN CATEGORÍA", foto: null },
  { nombre: "Bayron Mishell Mateos", anio: 2008, posicion: "VOL-MC", categoria: "MEDIANO", foto: "Bayron_Mishell_Mateos_2008_VOL-MC_MEDIANO.jpg" },
  { nombre: "César Alexis Varela", anio: 2009, posicion: "VOL-DEL", categoria: "MENOR", foto: "Cesar_Alexis_Varela_2009_VOL-DEL_MENOR.jpg" },
  { nombre: "César Giovani Lara", anio: 2009, posicion: "MC", categoria: "MENOR", foto: "Cesar_Giovani_Lara_2009_MC_Menor.jpg" },
  { nombre: "Deivid Antony Fuentes", anio: 2009, posicion: "DEF-CEN", categoria: "MENOR", foto: "Deivid_Antony_Fuentes_2009_DEF-CEN_MENOR.jpg" },
  { nombre: "Demian Marcus Arregui", anio: 2009, posicion: "LAT-VOL", categoria: "MENOR", foto: "Demian_Marcus_Arregui_2009_LAT-VOL_MENOR.jpg" },
  { nombre: "Félix Eduardo Martínez", anio: 2007, posicion: "VOL-DER", categoria: "MAYOR", foto: "Felix_Eduardo_Martinez_2007_VOL-DER_MAYOR.jpg" },
  { nombre: "Franco Luciano Cruz", anio: 2009, posicion: "DEL", categoria: "MENOR", foto: "Franco_Luciano_Cruz_2009_DEL_MENOR.jpg" },
  { nombre: "Gael Rodrigo Mellado", anio: 2008, posicion: "DEL", categoria: "MEDIANO", foto: "Gael_Rodrigo_Mellado_2008_DEL_MEDIANO.jpg" },
  { nombre: "Ignacio Hazzam Domínguez", anio: 2008, posicion: "MC", categoria: "MEDIANO", foto: "Ignacio_Hazzam_Dominguez_2008_MC_MEDIANO.jpg" },
  { nombre: "Iram Habid Barrientos", anio: 2009, posicion: "DEF-CEN", categoria: "MENOR", foto: "Iram_Habid_Barrientos_2009_DEF-CEN_MENOR.jpg" },
  { nombre: "Jesús Miguel Xolio", anio: 2009, posicion: "MC", categoria: "MENOR", foto: "Jesus_Miguel_Xolio_2009_MC_MENOR.jpg" },
  { nombre: "Jorge Eduardo Santiago", anio: 2007, posicion: "MC", categoria: "MAYOR", foto: "Jorge_Eduardo_Santiago_2007_MC_MAYOR.jpg" },
  { nombre: "José Miguel Sánchez", anio: 2008, posicion: "VOL-DER", categoria: "MEDIANO", foto: "Jose_Miguel_Sanchez_2008_VOL-DER_MEDIANO.jpg" },
  { nombre: "Joshua Alejo", anio: 2009, posicion: "PORTERO", categoria: "MENOR", foto: "Joshua_Alejo_2009_PORTERO_MENOR.jpg" },
  { nombre: "Juan Carlos", anio: 2010, posicion: "DEF-CEN", categoria: "MENOR", foto: "Juan_Carlos_2010_DEF-CEN_MENOR.jpg" },
  { nombre: "Juan Carlos Gonzales", anio: null, posicion: "DEF-CEN", categoria: "MENOR", foto: "Juan_Carlos_Gonzales_DEF-CEN_MENOR.jpg" },
  { nombre: "Juan Ramírez Bautista", anio: 2009, posicion: "DEF-CEN", categoria: "MENOR", foto: "Juan_Ramirez_Bautista_2009_DEF-CEN_MENOR.jpg" },
  { nombre: "Kevin Abel León", anio: 2006, posicion: "VOL-DEL", categoria: "MAYOR", foto: "Kevin_Abel_Leon_2006_VOL-DEL_MAYOR.jpg" },
  { nombre: "Luis Jareth Domínguez", anio: 2009, posicion: "LAT-VOL", categoria: "MENOR", foto: "Luis_Jareth_Dominguez_2009_LAT-VOL_MENOR.jpg" },
  { nombre: "Óscar Gabriel Ortega", anio: 2010, posicion: "DEL", categoria: "MENOR", foto: "Oscar_Gabriel_Ortega_2010_DEL_MENOR.jpg" },
  { nombre: "Ricardo Gael Cruz", anio: 2007, posicion: "DEL", categoria: "MAYOR", foto: "Ricardo_Gael_Cruz_2007_DELANTERO_MAYOR.jpg" },
  { nombre: "Roberto Alcantara Piña", anio: 2005, posicion: "PORTERO", categoria: "MAYOR", foto: "Roberto_Alcantara_Piña_2005_PORTERO_MAYOR.jpg" }
];

/* --- State --- */
let activeCategoria = "all";
let activePosicion = "all";

/* --- DOM --- */
const rosterEl = document.getElementById("roster");
const countEl = document.getElementById("player-count");
const categoriaFiltersEl = document.getElementById("categoria-filters");
const posicionFiltersEl = document.getElementById("posicion-filters");

/* --- Init --- */
function init() {
  buildPositionFilters();
  renderPlayers();
  bindCategoriaFilters();
  bindPositionFilters();
}

/* --- Build position filter buttons dynamically --- */
function buildPositionFilters() {
  const positions = [...new Set(players.map(p => p.posicion))].sort();
  positions.forEach(pos => {
    const btn = document.createElement("button");
    btn.className = "filter-btn filter-btn--pos";
    btn.dataset.filter = pos;
    btn.textContent = pos;
    posicionFiltersEl.appendChild(btn);
  });
}

/* --- Render player cards --- */
function renderPlayers() {
  const filtered = players.filter(p => {
    const matchCat = activeCategoria === "all" || p.categoria === activeCategoria;
    const matchPos = activePosicion === "all" || p.posicion === activePosicion;
    return matchCat && matchPos;
  });

  countEl.textContent = filtered.length;

  if (filtered.length === 0) {
    rosterEl.innerHTML = `
      <div class="no-results">
        <div class="no-results__icon">&#9917;</div>
        <p class="no-results__text">No se encontraron jugadores con estos filtros.</p>
      </div>
    `;
    return;
  }

  rosterEl.innerHTML = filtered.map((p, i) => `
    <article class="player-card${!p.foto ? ' player-card--pending' : ''}" style="animation-delay: ${i * 0.05}s">
      <div class="player-card__image-wrapper">
        ${p.foto
          ? `<img class="player-card__image" src="jugadores/${p.foto}" alt="${p.nombre}" loading="lazy">`
          : `<div class="player-card__placeholder">
               <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v1.2c0 .66.54 1.2 1.2 1.2h16.8c.66 0 1.2-.54 1.2-1.2v-1.2c0-3.2-6.4-4.8-9.6-4.8z" fill="currentColor"/>
               </svg>
               <span>Sin foto</span>
             </div>`
        }
        <span class="player-card__category player-card__category--${p.categoria === 'SIN CATEGORÍA' ? 'sin-categoria' : p.categoria.toLowerCase()}">${p.categoria}</span>
      </div>
      <div class="player-card__info">
        <h3 class="player-card__name">${p.nombre}</h3>
        <div class="player-card__meta">
          <span class="player-card__position${p.posicion === 'SIN POSICIÓN' ? ' player-card__position--pending' : ''}">${p.posicion}</span>
          <span class="player-card__year">${p.anio ? 'Nac. ' + p.anio : ''}</span>
        </div>
      </div>
    </article>
  `).join('');
}

/* --- Bind category filters --- */
function bindCategoriaFilters() {
  categoriaFiltersEl.addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    categoriaFiltersEl.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("filter-btn--active"));
    btn.classList.add("filter-btn--active");
    activeCategoria = btn.dataset.filter;
    renderPlayers();
  });
}

/* --- Bind position filters --- */
function bindPositionFilters() {
  posicionFiltersEl.addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    posicionFiltersEl.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("filter-btn--active"));
    btn.classList.add("filter-btn--active");
    activePosicion = btn.dataset.filter;
    renderPlayers();
  });
}

/* --- Start --- */
document.addEventListener("DOMContentLoaded", init);
