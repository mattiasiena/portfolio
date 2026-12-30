/* Menu a tendina: si apre con un clic; si chiude scegliendo una voce, toccando fuori o con Esc. */
(() => {
  const menu = document.getElementById("menu");
  const button = menu.querySelector(".menu-button");
  const list = document.getElementById("menu-list");

  const isOpen = () => menu.classList.contains("open");
  function set(open) {
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
  }

  button.addEventListener("click", () => set(!isOpen()));
  list.addEventListener("click", (event) => { if (event.target.closest("a")) set(false); });
  document.addEventListener("pointerdown", (event) => { if (isOpen() && !menu.contains(event.target)) set(false); });
  menu.addEventListener("focusout", (event) => { if (event.relatedTarget && !menu.contains(event.relatedTarget)) set(false); });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    set(false);
    button.focus();
  });

  /* ---------- Sezione che si sta leggendo ---------- */

  // Nella pagina di un progetto le voci portano alla home: qui non c'è niente da seguire
  const links = [...document.querySelectorAll(".name, .menu-list a")].filter((link) => link.hash && document.querySelector(link.hash));
  if (!links.length) return;

  const titles = links.map((link) => {
    const section = document.querySelector(link.hash);
    return section.querySelector(".title") || section;
  });

  function mark() {
    let now = 0;
    titles.forEach((title, i) => { if (title.getBoundingClientRect().top < innerHeight * 0.3) now = i; });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) now = links.length - 1; // in fondo alla pagina
    links.forEach((link, i) => {
      if (i === now) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  addEventListener("scroll", mark, { passive: true });
  addEventListener("resize", mark);
  mark();
})();
