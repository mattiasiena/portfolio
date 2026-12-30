/* Sfondo animato: curve di livello, come su una carta topografica.
   Un rilievo morbido cambia forma lentamente; le linee uniscono i punti alla stessa altezza.
   Nella home occupa tutta la prima schermata; tra una sezione e l'altra è più tenue e si spegne dove comincia il testo. */
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const CELL = 10;        // passo della griglia, in pixel: più piccolo, linee più morbide
  const SPEED = 0.07;     // quanto in fretta cambia il rilievo
  const FRAME = 1 / 30;   // il movimento è lento: bastano 30 disegni al secondo
  const SPARE = 160;      // quanto disegnare oltre i bordi dello schermo, per quando si scorre in fretta
  const LEVELS = Array.from({ length: 15 }, (_, n) => 0.15 + n * 0.05);
  const THIN = "rgb(192 158 206 / 0.17)", BOLD = "rgb(236 184 176 / 0.3)"; // una linea ogni cinque è più chiara

  /* ---------- Rilievo ---------- */

  // Un mescolamento ripetibile: lo sfondo parte sempre dalla stessa forma.
  const order = Array.from({ length: 256 }, (_, i) => i);
  let seed = 5;
  for (let i = 255; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    const j = Math.floor(seed / 4294967296 * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const mix = (a, b, t) => a + (b - a) * t;

  // Rumore di Perlin a tre dimensioni: due per lo schermo, una per il tempo.
  function slope(X, Y, Z, dx, dy, dz) {
    const h = order[(order[(order[X & 255] + Y) & 255] + Z) & 255] % 12;
    const m = h < 8 ? dx : dy, n = h < 4 ? dy : dz;
    return (h & 1 ? -m : m) + (h & 2 ? -n : n);
  }
  function height(x, y, z) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    const a = x - X, b = y - Y, c = z - Z, u = ease(a), v = ease(b);
    const layer = (k) => mix(
      mix(slope(X, Y, Z + k, a, b, c - k), slope(X + 1, Y, Z + k, a - 1, b, c - k), u),
      mix(slope(X, Y + 1, Z + k, a, b - 1, c - k), slope(X + 1, Y + 1, Z + k, a - 1, b - 1, c - k), u), v);
    return 0.5 + 0.62 * mix(layer(0), layer(1), ease(c));
  }

  /* ---------- Disegno ---------- */

  // Quali lati di una cella attraversa la linea, secondo gli angoli che stanno più in alto.
  const TOP = 0, RIGHT = 1, BOTTOM = 2, LEFT = 3;
  const CUTS = [
    [], [LEFT, TOP], [TOP, RIGHT], [LEFT, RIGHT], [RIGHT, BOTTOM], [LEFT, TOP, RIGHT, BOTTOM], [TOP, BOTTOM], [LEFT, BOTTOM],
    [BOTTOM, LEFT], [TOP, BOTTOM], [TOP, RIGHT, BOTTOM, LEFT], [RIGHT, BOTTOM], [RIGHT, LEFT], [TOP, RIGHT], [LEFT, TOP], []
  ];

  let time = 0;           // uguale per tutti gli sfondi: il rilievo è uno solo, lungo tutta la pagina

  // Ricaricando la pagina il rilievo continua da dove era arrivato.
  try { time = Number(sessionStorage.getItem("contours")) || 0; } catch { /* memoria non disponibile */ }
  addEventListener("pagehide", () => {
    try { sessionStorage.setItem("contours", time.toFixed(2)); } catch { /* memoria non disponibile */ }
  });

  // Uno sfondo: il canvas, i testi che ha davanti e il suo pezzo di rilievo.
  function sheet(canvas) {
    const words = canvas.parentElement.querySelector(".intro") || canvas.parentElement;
    const title = words.querySelector("h1, .title");
    const start = words.querySelector(".intro-name") || title;   // la prima riga di testo
    const ctx = canvas.getContext("2d");

    let width = 0, tall = 0, columns = 0, rows = 0;
    let field = new Float32Array(0);
    let quiet = null;       // zone dei testi, dove lo sfondo si attenua
    let origin = 0;         // distanza dello sfondo dall'inizio della pagina
    let shift = 0;          // la griglia parte dallo stesso punto in tutti gli sfondi: dove si incrociano le linee coincidono

    // Mentre si muove si ridisegna solo la parte sullo schermo; da fermo (whole) tutto lo sfondo.
    function draw(whole) {
      const view = scrollY - origin + shift;
      const first = whole ? 0 : Math.max(0, Math.floor((view - SPARE) / CELL));
      const end = whole ? rows : Math.min(rows, Math.ceil((view + innerHeight + SPARE) / CELL) + 1);
      if (end - first < 2) return;

      const z = time * SPEED + 3.2;
      for (let y = first, i = first * columns; y < end; y++) {
        for (let x = 0; x < columns; x++, i++) {
          const px = x * CELL, py = y * CELL - shift + origin;
          field[i] = height(px / 310 + 7.3, py / 310 + 3.6, z) * 0.86 + height(px / 170 + 40.2, py / 170 + 9.7, z * 1.2) * 0.14;
        }
      }

      const from = first ? Math.round(first * CELL - shift) : 0;
      const to = end < rows ? Math.round((end - 1) * CELL - shift) : tall;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, from, width, to - from);
      ctx.clip();
      ctx.clearRect(0, from, width, to - from);
      ctx.lineCap = "round";
      LEVELS.forEach((level, n) => {
        const bold = n % 5 === 2;
        ctx.beginPath();
        for (let y = first; y < end - 1; y++) {
          for (let x = 0; x < columns - 1; x++) {
            const i = y * columns + x;
            const a = field[i], b = field[i + 1], c = field[i + columns + 1], d = field[i + columns];
            const cuts = CUTS[(a > level) | (b > level) << 1 | (c > level) << 2 | (d > level) << 3];
            for (let k = 0; k < cuts.length; k++) {
              const side = cuts[k];
              const across = side === TOP ? (level - a) / (b - a) : side === BOTTOM ? (level - d) / (c - d) : side === RIGHT ? 1 : 0;
              const down = side === LEFT ? (level - a) / (d - a) : side === RIGHT ? (level - b) / (c - b) : side === BOTTOM ? 1 : 0;
              ctx[k % 2 ? "lineTo" : "moveTo"]((x + across) * CELL, (y + down) * CELL - shift);
            }
          }
        }
        ctx.lineWidth = bold ? 1.3 : 1;
        ctx.strokeStyle = bold ? BOLD : THIN;
        ctx.stroke();
      });
      hush();
      ctx.restore();
    }

    // Attenua le linee dietro al menu, alla frase e ai link, così i testi si leggono bene.
    function hush() {
      const fade = (gradient, strength) => {
        gradient.addColorStop(0, `rgb(0 0 0 / ${strength})`);
        gradient.addColorStop(0.62, `rgb(0 0 0 / ${strength})`);
        gradient.addColorStop(1, "rgb(0 0 0 / 0)");
        return gradient;
      };
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade(ctx.createLinearGradient(0, 0, 0, quiet.top), 0.75);
      ctx.fillRect(0, 0, width, quiet.top);
      ctx.translate(quiet.x, quiet.y);
      ctx.scale(quiet.rx, quiet.ry);
      ctx.fillStyle = fade(ctx.createRadialGradient(0, 0, 0, 0, 0, 1), 0.75);
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }

    function fit() {
      const ratio = Math.min(2, devicePixelRatio || 1);
      width = canvas.clientWidth;
      tall = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(tall * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = Math.ceil(width / CELL) + 1;
      rows = Math.ceil(tall / CELL) + 2;
      field = new Float32Array(columns * rows);

      const page = canvas.getBoundingClientRect(), text = title.getBoundingClientRect(), all = words.getBoundingClientRect();
      const top = start.getBoundingClientRect().top;
      origin = page.top + scrollY;
      shift = ((origin % CELL) + CELL) % CELL;
      const under = canvas.closest(".home, .page") ? -canvas.offsetTop : 0;   // quanto lo sfondo sale dietro all'header
      const wide = Math.min(text.width, width * 0.4 + 60);
      const high = all.bottom - top;
      quiet = {
        top: under * 1.5,
        x: text.left - page.left + wide * 0.44, y: top - page.top + high / 2,
        rx: wide * 0.86, ry: high * 0.86
      };
      draw(true);
    }

    const resized = new ResizeObserver(fit);
    resized.observe(canvas);
    resized.observe(words);   // i testi cambiano misura con la lingua e con i caratteri
    fit();
    return { canvas, draw, visible: true };
  }

  const sheets = [...document.querySelectorAll(".contours")].map(sheet);

  /* ---------- Animazione ---------- */

  let frame = 0, last = 0, due = 0;
  let paused = false;
  const shown = () => sheets.filter((one) => one.visible);

  function step(now) {
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    due += dt;
    if (due >= FRAME * 0.9) {
      time += due;
      due = 0;
      shown().forEach((one) => one.draw());
    }
    frame = requestAnimationFrame(step);
  }

  function play() {
    cancelAnimationFrame(frame);
    if (calm.matches || paused) return sheets.forEach((one) => one.draw(true));
    if (!shown().length) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }

  /* ---------- Header ---------- */

  // Trasparente in cima alla pagina; appena si scorre torna pieno, per non coprire il testo.
  const atTop = () => document.documentElement.classList.toggle("at-top", scrollY < 4);
  addEventListener("scroll", atTop, { passive: true });
  atTop();

  /* ---------- Avvio ---------- */

  // Lavorano solo gli sfondi che si vedono
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) sheets.find((one) => one.canvas === entry.target).visible = entry.isIntersecting;
    play();
  });
  sheets.forEach((one) => seen.observe(one.canvas));
  calm.addEventListener("change", play);
  document.addEventListener("cubepause", (event) => { paused = event.detail; play(); }); // spazio, da js/cube.js
  play();
})();
