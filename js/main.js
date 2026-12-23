/* Cambio lingua, comune a tutte le pagine.
   L'italiano viene letto dall'HTML, l'inglese da js/en.js. */
(() => {
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const EN = window.EN || {};

  const description = document.querySelector('meta[name="description"]');
  const texts = [...document.querySelectorAll("[data-t]")];
  const labels = [...document.querySelectorAll("[data-t-label]")];
  const buttons = [...document.querySelectorAll("[data-lang]")];

  const IT = {};
  texts.forEach((el) => { IT[el.dataset.t] = el.textContent.replace(/[ \t\r\n]+/g, " ").trim(); });
  labels.forEach((el) => { IT[el.dataset.tLabel] = el.getAttribute("aria-label").replace(/\s+/g, " "); });

  const words = { it: IT, en: EN };
  const head = { it: [document.title, description.content], en: EN.pages?.[root.dataset.page] };

  const missing = Object.keys(IT).filter((key) => !(key in EN));
  if (missing.length) console.warn("Traduzioni mancanti in js/en.js:", missing.join(", "));

  const say = (lang, key) => words[lang][key] ?? IT[key];

  function applyLang(lang) {
    root.lang = lang;
    [document.title, description.content] = head[lang] ?? head.it;
    texts.forEach((el) => { el.textContent = say(lang, el.dataset.t); });
    labels.forEach((el) => { el.setAttribute("aria-label", say(lang, el.dataset.tLabel)); });
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }

  function remember(lang) {
    try { localStorage.setItem("lang", lang); } catch { /* memoria non disponibile */ }
  }

  function chooseLang(lang) {
    if (lang === root.lang) return;
    remember(lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    try { history.replaceState(null, "", url); } catch { /* pagina aperta come file */ }

    if (document.startViewTransition && !calm.matches) {
      document.startViewTransition(() => applyLang(lang));
    } else {
      applyLang(lang);
    }
  }

  // Ordine: link condiviso (?lang=en), scelta precedente, lingua del browser.
  function firstLang() {
    const known = (value) => (value === "it" || value === "en" ? value : null);
    const shared = known(new URLSearchParams(location.search).get("lang"));
    if (shared) {
      remember(shared); // così la lingua resta la stessa passando alle altre pagine
      return shared;
    }
    let saved = null;
    try { saved = known(localStorage.getItem("lang")); } catch { /* memoria non disponibile */ }
    return saved || (navigator.language.toLowerCase().startsWith("it") ? "it" : "en");
  }

  buttons.forEach((b) => b.addEventListener("click", () => chooseLang(b.dataset.lang)));
  applyLang(firstLang());
})();
