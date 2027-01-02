/* Animazione dei titoli grandi, nella home e nelle pagine dei progetti: un cursore scrive print("Profilo"),
   poi la riga "viene eseguita" e resta solo il risultato, il titolo.
   Parte una volta sola, quando il titolo entra nello schermo. I colori sono in css/style.css, alla voce "Titoli animati".
   Il codice è solo un velo sopra il titolo, che tiene il suo posto: il testo intorno non si sposta. */
(() => {
  const titles = [...document.querySelectorAll(".title")];
  titles.forEach((title) => title.classList.add("ready")); // da qui in poi se ne occupa questo file
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  const STAY = 120;                 // millisecondi: un titolo che passa soltanto, mentre la pagina scorre, non parte
  const KEYS = [38, 62, 44, 75, 50]; // tempo tra un tasto e l'altro: un po' irregolare, come chi scrive davvero
  const PAUSE = 380;                // attesa prima di eseguire la riga
  const RUN = 520;                  // quanto impiega il titolo ad andare al suo posto

  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const part = (name, text = "") => {
    const el = document.createElement("span");
    el.className = name;
    el.textContent = text;
    return el;
  };

  async function play(title) {
    const text = title.textContent;
    const place = part("place", text);
    const code = part("code");
    const call = part("call"), open = part("sign"), said = part("said"), close = part("sign"), caret = part("caret");
    code.append(call, open, said, close, caret);
    place.setAttribute("aria-hidden", "true");
    code.setAttribute("aria-hidden", "true");
    title.setAttribute("aria-label", text); // chi usa un lettore di schermo sente solo il titolo
    title.replaceChildren(place, code);
    title.classList.remove("wait");

    const here = () => title.contains(code); // falso se intanto è cambiata la lingua: il testo nuovo c'è già

    let n = 0;
    for (const [el, string] of [[call, "print"], [open, '("'], [said, text], [close, '")']]) {
      for (const letter of string) {
        await wait(KEYS[n++ % KEYS.length]);
        if (!here()) break;
        el.textContent += letter;
      }
    }
    if (here()) {
      caret.classList.add("blink");
      await wait(PAUSE);
    }
    if (here()) {
      caret.remove();
      code.classList.add("run");
      const far = place.getBoundingClientRect().left - said.getBoundingClientRect().left;
      const style = getComputedStyle(title);
      const move = { duration: RUN, easing: "cubic-bezier(0.3, 0.7, 0.2, 1)", fill: "forwards" };
      [call, open, close].forEach((el) => el.animate({ opacity: 0 }, { duration: RUN * 0.45, fill: "forwards" }));
      await said.animate({ transform: `translateX(${far}px)`, fontWeight: style.fontWeight, color: style.color }, move).finished.catch(() => {});
    }
    if (here()) title.textContent = text;
    title.removeAttribute("aria-label");
  }

  const timers = new Map();
  const watch = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    clearTimeout(timers.get(target));
    if (!isIntersecting) return;
    timers.set(target, setTimeout(() => { watch.unobserve(target); play(target); }, STAY));
  }), { rootMargin: "-64px 0px -6% 0px" });

  titles.forEach((title) => { title.classList.add("wait"); watch.observe(title); });
})();
