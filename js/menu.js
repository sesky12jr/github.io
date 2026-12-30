/* Crea el menú y la portada. Normalmente no hace falta tocar este archivo. */
(function () {
  const raiz = document.body.dataset.raiz || "";
  const actual = location.pathname.split("/").pop();

  function crear(etiqueta, clase, texto) {
    const e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  }

  function lista(area) {
    const ul = crear("ul");
    PROYECTOS.filter(p => p.area === area).forEach(p => {
      const li = crear("li"), a = crear("a");
      a.href = raiz + "proyectos/" + p.pagina;
      if (p.pagina === actual) a.setAttribute("aria-current", "page");
      a.append(crear("strong", "", p.titulo), crear("span", "", p.resumen));
      li.append(a);
      ul.append(li);
    });
    return ul;
  }

  document.querySelectorAll("[data-areas]").forEach(hueco => {
    const grupos = Object.keys(AREAS).map(id => {
      const g = crear("div", "grupo " + AREAS[id].color);
      g.append(crear("p", "area", AREAS[id].nombre), lista(id));
      return g;
    });
    hueco.prepend(...grupos);
  });

  // Cerrar el menú al pulsar fuera o con Escape
  const menu = document.querySelector(".desplegable");
  if (!menu) return;
  document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
  });
})();
