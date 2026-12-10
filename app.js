// =====================================================================
// 1. BASE DE DATOS EN JAVASCRIPT (Agrega aquí tus artículos mensuales)
// =====================================================================
const articulos = [
    {
        id: 1,
        categoria: "Categoría 1",
        fecha_iso: "2026-12-04",
        fecha_texto: "4 de diciembre, 2026",
        imagen_texto: "Imagen destacada (16:9)",
        titulo: "Título del primer artículo de ejemplo",
        extracto: "Este es el extracto inicial del artículo. Sirve para darle contexto rápido al lector antes de que haga clic para leer la publicación completa.",
        contenido: [
            "Este es el contenido completo del primer artículo cargado dinámicamente mediante JavaScript.",
            "Puedes agregar tantos párrafos como necesites dentro de este arreglo para construir entradas extensas, guías o ensayos."
        ]
    },
    {
        id: 2,
        categoria: "Categoría 2",
        fecha_iso: "2026-11-28",
        fecha_texto: "28 de noviembre, 2026",
        imagen_texto: "Imagen destacada (16:9)",
        titulo: "Título del segundo artículo de ejemplo",
        extracto: "Un resumen breve que explica el tema principal de esta entrada. Puedes duplicar este bloque tantas veces como artículos necesites.",
        contenido: [
            "Desarrollo completo de la segunda entrada del blog. Al hacer clic en 'Leer más', el lector puede leer el texto completo sin abandonar la página.",
            "Esta versión funciona 100% en el navegador sin necesidad de servidor PHP ni base de datos."
        ]
    },
    {
        id: 3,
        categoria: "Categoría 1",
        fecha_iso: "2026-11-15",
        fecha_texto: "15 de noviembre, 2026",
        imagen_texto: "Imagen destacada (16:9)",
        titulo: "Título del tercer artículo de ejemplo",
        extracto: "Texto provisional para visualizar cómo se comporta el ritmo vertical entre varias tarjetas dentro de la columna principal.",
        contenido: [
            "Tercer artículo de ejemplo dentro de la Categoría 1. Observa cómo el contador lateral calcula automáticamente cuántas entradas existen por cada tema."
        ]
    }
];

let categoriaActual = "Todas";
let terminoBusqueda = "";

// Referencias al DOM
const postsContainer  = document.getElementById("posts-container");
const categoriesList  = document.getElementById("categories-list");
const popularList     = document.getElementById("popular-list");
const feedHeading     = document.getElementById("feed-heading");
const resetFilterBtn  = document.getElementById("reset-filter-btn");
const searchInput     = document.getElementById("search-input");
const progressBar     = document.getElementById("reading-progress");
const themeToggleBtn  = document.getElementById("theme-toggle");

// =====================================================================
// 2. RENDERIZADO DE ARTÍCULOS Y WIDGETS LATERALES
// =====================================================================
function renderPosts() {
    const filtrados = articulos.filter(art => {
        const coincideCat = (categoriaActual === "Todas" || art.categoria === categoriaActual);
        const texto = `${art.titulo} ${art.extracto} ${art.categoria}`.toLowerCase();
        const coincideBusq = texto.includes(terminoBusqueda.toLowerCase());
        return coincideCat && coincideBusq;
    });

    if (terminoBusqueda.trim() !== "") {
        feedHeading.textContent = `Resultados para: "${terminoBusqueda}" (${filtrados.length})`;
        resetFilterBtn.classList.remove("hidden");
    } else if (categoriaActual !== "Todas") {
        feedHeading.textContent = `Categoría: ${categoriaActual}`;
        resetFilterBtn.classList.remove("hidden");
    } else {
        feedHeading.textContent = "Últimas entradas";
        resetFilterBtn.classList.add("hidden");
    }

    if (filtrados.length === 0) {
        postsContainer.innerHTML = `
            <div class="empty-state">
                <p>No se encontraron artículos que coincidan con tu búsqueda.</p>
                <button type="button" onclick="filterByCategory('Todas')" class="btn-nav">Volver al inicio</button>
            </div>
        `;
        return;
    }

    postsContainer.innerHTML = filtrados.map(art => `
        <article class="post-card">
            <div class="post-image-placeholder">${art.imagen_texto}</div>
            <div class="post-content">
                <div class="post-meta">
                    <span class="badge">${art.categoria}</span>
                    <time datetime="${art.fecha_iso}">${art.fecha_texto}</time>
                </div>
                <h2 class="post-title">
                    <a href="#articulo-${art.id}" onclick="openArticleModal(${art.id}); return false;">${art.titulo}</a>
                </h2>
                <p class="post-excerpt">${art.extracto}</p>
                <a href="#articulo-${art.id}" onclick="openArticleModal(${art.id}); return false;" class="read-more">Leer más &rarr;</a>
            </div>
        </article>
    `).join("");
}

function renderSidebarWidgets() {
    const conteo = {};
    articulos.forEach(art => {
        conteo[art.categoria] = (conteo[art.categoria] || 0) + 1;
    });

    categoriesList.innerHTML = Object.entries(conteo).map(([cat, total]) => `
        <li>
            <a onclick="filterByCategory('${cat}')">
                ${cat} <span>(${total})</span>
            </a>
        </li>
    `).join("");

    popularList.innerHTML = articulos.slice(0, 3).map(art => `
        <li>
            <a onclick="openArticleModal(${art.id})">${art.titulo}</a>
        </li>
    `).join("");
}

// =====================================================================
// 3. FILTRADO, BÚSQUEDA Y MODAL DE LECTURA
// =====================================================================
function filterByCategory(categoria) {
    categoriaActual = categoria;
    terminoBusqueda = "";
    searchInput.value = "";

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.getAttribute("data-cat") === categoria);
    });

    renderPosts();
}

searchInput.addEventListener("input", (e) => {
    terminoBusqueda = e.target.value;
    renderPosts();
});

function openArticleModal(id) {
    const art = articulos.find(a => a.id === id);
    if (!art) return;

    document.getElementById("modal-badge").textContent = art.categoria;
    document.getElementById("modal-title").textContent = art.titulo;
    document.getElementById("modal-date").textContent  = art.fecha_texto;
    document.getElementById("modal-body").innerHTML    = art.contenido.map(p => `<p>${p}</p>`).join("");

    document.getElementById("article-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeArticleModal() {
    document.getElementById("article-modal").classList.add("hidden");
    document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeArticleModal();
});

document.getElementById("article-modal").addEventListener("click", (e) => {
    if (e.target.id === "article-modal") closeArticleModal();
});

// =====================================================================
// 4. MODO OSCURO Y BARRA DE PROGRESO DE LECTURA
// =====================================================================
if (localStorage.getItem("blog_theme") === "dark") {
    document.body.classList.add("dark-mode");
}

themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("blog_theme", isDark ? "dark" : "light");
});

window.addEventListener("scroll", () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
});

// Inicialización
document.getElementById("current-year").textContent = new Date().getFullYear();
renderSidebarWidgets();
renderPosts();
