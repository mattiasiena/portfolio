/* Ipercubo: un cubo a quattro dimensioni.
   Ogni vertice ha coordinate x, y, z, w. L'orientamento è una matrice 4×4;
   il disegno proietta prima da 4D a 3D, poi da 3D allo schermo. */
(() => {
  const stage = document.getElementById("cube");
  const canvas = stage.querySelector("canvas");
  const spot = document.getElementById("spot"); // la zona in cui il cubo sta a riposo
  const hint = document.getElementById("hint");
  const ctx = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // Telefono: schermo tattile stretto, oppure basso quando è in orizzontale.
  const phone = matchMedia("(any-pointer: coarse) and (max-width: 720px), (any-pointer: coarse) and (max-height: 500px)");

  const X = 0, Y = 1, Z = 2, W = 3;
  const EYE_4D = 4;     // distanza dell'occhio lungo la quarta dimensione
  const EYE_3D = 8;     // distanza dell'occhio nello spazio normale
  const REACH = 2.5;    // ingombro massimo della figura (2,41 unità) più un margine

  /* ---------- Figura: 16 vertici, 32 spigoli, 24 facce ---------- */

  const vertices = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map((axis) => (i >> axis & 1 ? 1 : -1)));
  const edges = [];
  const faces = [];
  for (let i = 0; i < 16; i++) {
    for (let a = 0; a < 4; a++) {
      if (i >> a & 1) continue;
      edges.push([i, i | 1 << a]);
      for (let b = a + 1; b < 4; b++) {
        if (!(i >> b & 1)) faces.push([i, i | 1 << a, i | 1 << a | 1 << b, i | 1 << b]);
      }
    }
  }

  /* ---------- Orientamento ---------- */

  const pose = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];

  // Ruota nel piano formato da due assi dello schermo.
  function turn(a, b, angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    for (let k = 0; k < 4; k++) {
      const p = pose[a][k], q = pose[b][k];
      pose[a][k] = c * p - s * q;
      pose[b][k] = s * p + c * q;
    }
  }

  // Dopo molte rotazioni gli arrotondamenti deformerebbero il cubo: riporta gli assi ad angolo retto.
  function straighten() {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < i; j++) {
        const dot = pose[i].reduce((sum, v, k) => sum + v * pose[j][k], 0);
        pose[i] = pose[i].map((v, k) => v - dot * pose[j][k]);
      }
      const size = Math.hypot(...pose[i]);
      pose[i] = pose[i].map((v) => v / size);
    }
  }

  turn(X, Z, -0.52);
  turn(Y, Z, 0.36);

  /* ---------- Stato ---------- */

  let width = 0, height = 0, scale = 1;
  let home = { x: 0, y: 0 };          // centro della zona di riposo
  let offset = { x: 0, y: 0 };        // spostamento da quel centro
  let homing = false;                 // sta tornando al centro
  let paused = false;
  let drift = calm.matches ? 0 : 1;   // quanto conta il movimento spontaneo, da 0 a 1
  let idle = 99;                      // secondi dall'ultimo gesto
  const spin = { xz: 0, yz: 0, xy: 0, xw: 0, zw: 0 }; // inerzia, radianti al secondo
  const planes = { xz: [X, Z], yz: [Y, Z], xy: [X, Y], xw: [X, W], zw: [Z, W] };
  const DRIFT = { xz: -0.1, yz: 0.03, xy: 0, xw: 0.26, zw: 0.05 };

  // All'apertura nasce una dimensione alla volta: punto, linea, quadrato, cubo, ipercubo.
  let age = calm.matches ? 99 : 0;
  const grown = (axis) => {
    const t = Math.min(1, Math.max(0, (age - 0.15 - axis * 0.5) / 0.9));
    return 1 - Math.pow(1 - t, 4);
  };

  /* ---------- Disegno ---------- */

  // Il colore indica la posizione nella quarta dimensione: viola lontano, pesca vicino.
  const FAR = [134, 94, 158], NEAR = [255, 216, 192];
  const tone = (w) => Math.min(1, Math.max(0, (w + 1.5) / 3));
  const paint = (t, alpha) => `rgb(${FAR.map((v, i) => Math.round(v + (NEAR[i] - v) * t)).join(" ")} / ${alpha.toFixed(3)})`;

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const size = [grown(X), grown(Y), grown(Z), grown(W)];
    const cx = home.x + offset.x, cy = home.y + offset.y;

    const points = vertices.map((v) => {
      const p = pose.map((row) => row.reduce((sum, r, k) => sum + r * v[k] * size[k], 0));
      const near4 = EYE_4D / (EYE_4D - p[W]);
      const z = p[Z] * near4;
      const near3 = EYE_3D / (EYE_3D - z);
      const near = near4 * near3;
      return { x: cx + p[X] * near * scale, y: cy - p[Y] * near * scale, z, near, t: tone(p[W]) };
    });

    const middle = (ids, key) => ids.reduce((sum, i) => sum + points[i][key], 0) / ids.length;
    const byDepth = (list) => list.map((ids) => [middle(ids, "z"), ids]).sort((a, b) => a[0] - b[0]).map((e) => e[1]);

    for (const face of byDepth(faces)) {
      ctx.beginPath();
      face.forEach((i, k) => ctx[k ? "lineTo" : "moveTo"](points[i].x, points[i].y));
      ctx.closePath();
      const t = middle(face, "t");
      ctx.fillStyle = paint(t, 0.03 + 0.045 * t);
      ctx.fill();
    }

    ctx.lineCap = "round";
    const unit = scale / 120;
    for (const [i, j] of byDepth(edges)) {
      const a = points[i], b = points[j];
      const line = ctx.createLinearGradient(a.x, a.y, b.x + 0.01, b.y);
      line.addColorStop(0, paint(a.t, 0.55 + 0.45 * a.t));
      line.addColorStop(1, paint(b.t, 0.55 + 0.45 * b.t));
      ctx.strokeStyle = line;
      ctx.lineWidth = Math.max(0.9, 1.4 * unit * (a.near + b.near) / 2);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    for (const p of [...points].sort((a, b) => a.z - b.z)) {
      ctx.fillStyle = paint(p.t, 1);
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.8, 2.9 * unit * p.near), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ---------- Animazione ---------- */

  let frame = 0;
  let last = 0;

  function step(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    age += dt;
    idle += dt;

    const free = pointers.size === 0;
    const wander = !calm.matches && !paused && free && idle > 2.5;
    drift += ((wander ? 1 : 0) - drift) * Math.min(1, dt * 1.6);

    let speed = 0;
    for (const key in planes) {
      if (free) {
        turn(...planes[key], (spin[key] + DRIFT[key] * drift) * dt);
        spin[key] *= Math.exp(-dt * 1.9);
      }
      speed += Math.abs(spin[key]);
    }
    straighten();

    if (homing) {
      offset.x *= Math.exp(-dt * 7);
      offset.y *= Math.exp(-dt * 7);
      if (Math.hypot(offset.x, offset.y) < 0.3) { offset = { x: 0, y: 0 }; homing = false; }
    }

    draw();
    const alive = age < 4 || speed > 0.002 || homing || !free || (!calm.matches && !paused) || drift > 0.002;
    frame = alive ? requestAnimationFrame(step) : 0;
  }

  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }

  /* ---------- Gesti ---------- */

  const pointers = new Map();
  let moving = false;
  let stamp = 0;

  function touched() {
    idle = 0;
    homing = false;
    if (!hint.classList.contains("gone")) {
      hint.classList.add("gone");
      try { sessionStorage.setItem("cube", "known"); } catch { /* memoria non disponibile */ }
    }
    wake();
  }

  function shift(dx, dy) {
    // Il centro del cubo resta sempre ad almeno 40 pixel dai bordi.
    const limit = (value, start, room) => Math.max(40 - start, Math.min(room - 40 - start, value));
    offset.x = limit(offset.x + dx, home.x, width);
    offset.y = limit(offset.y + dy, home.y, height);
  }

  // Applica subito la rotazione e ne ricorda la velocità, per l'inerzia al rilascio.
  function drive(turns, seconds) {
    for (const key in spin) {
      const angle = turns[key] || 0;
      if (angle) turn(...planes[key], angle);
      spin[key] = spin[key] * 0.7 + (angle / seconds) * 0.3;
    }
  }

  const spread = () => {
    const [a, b] = [...pointers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, gap: Math.hypot(b.x - a.x, b.y - a.y), angle: Math.atan2(b.y - a.y, b.x - a.x) };
  };

  stage.addEventListener("pointerdown", (event) => {
    if (event.button === 1 || pointers.size === 2) return;
    stage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    moving = event.button === 2 || event.shiftKey;
    stage.classList.add(moving ? "moving" : "turning");
    for (const key in spin) spin[key] = 0;
    stamp = event.timeStamp;
    touched();
  });

  stage.addEventListener("pointermove", (event) => {
    const held = pointers.get(event.pointerId);
    if (!held) return;
    const seconds = Math.max(0.008, (event.timeStamp - stamp) / 1000);
    stamp = event.timeStamp;
    const before = pointers.size === 2 ? spread() : null;
    const dx = event.clientX - held.x, dy = event.clientY - held.y;
    held.x = event.clientX;
    held.y = event.clientY;

    if (before) {
      const after = spread();
      shift(after.x - before.x, after.y - before.y);
      const twist = Math.atan2(Math.sin(after.angle - before.angle), Math.cos(after.angle - before.angle));
      drive({ zw: Math.log(Math.max(1, after.gap) / Math.max(1, before.gap)) * 1.5, xy: -twist }, seconds);
    } else if (moving) {
      shift(dx, dy);
    } else {
      const grip = 1 / (scale * 1.75); // la superficie segue il puntatore
      drive({ xz: -dx * grip, yz: dy * grip }, seconds);
    }
    idle = 0;
    wake();
  });

  function release(event) {
    if (!pointers.delete(event.pointerId)) return;
    // Se il puntatore era già fermo, il cubo non deve ripartire da solo.
    if (event.timeStamp - stamp > 90) for (const key in spin) spin[key] = 0;
    if (!pointers.size) stage.classList.remove("moving", "turning");
    moving = false;
    idle = 0;
  }
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("contextmenu", (event) => event.preventDefault());
  stage.addEventListener("dblclick", () => { touched(); homing = true; });

  stage.addEventListener("wheel", (event) => {
    // Se la pagina è più alta della finestra la rotella serve a scorrere.
    if (event.ctrlKey || document.documentElement.scrollHeight > innerHeight + 1) return;
    event.preventDefault();
    const pixels = event.deltaMode === 1 ? 32 : 1;
    touched();
    spin.zw = Math.min(5, Math.max(-5, spin.zw - event.deltaY * pixels * 0.006));
    spin.xw = Math.min(5, Math.max(-5, spin.xw + event.deltaX * pixels * 0.006));
  }, { passive: false });

  stage.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const push = 0.9;
    if (arrows[event.key]) {
      const [x, y] = arrows[event.key];
      touched();
      if (event.shiftKey) shift(x * 24, y * 24);
      else { spin.xz -= x * push; spin.yz += y * push; }
    } else if (event.key === "+" || event.key === "=") {
      touched(); spin.zw += push;
    } else if (event.key === "-") {
      touched(); spin.zw -= push;
    } else if (event.key === " ") {
      touched(); paused = !paused;
      document.dispatchEvent(new CustomEvent("cubepause", { detail: paused })); // ferma anche lo sfondo
      for (const key in spin) spin[key] = 0;
    } else if (event.key === "Enter") {
      touched(); homing = true;
    } else {
      return;
    }
    event.preventDefault();
  });

  /* ---------- Telefono: il cubo si muove da solo e non si può toccare ---------- */

  function setMode() {
    const solo = phone.matches;
    stage.classList.toggle("solo", solo); // il CSS toglie i gesti e l'istruzione
    stage.setAttribute("role", solo ? "img" : "application");
    if (solo) {
      stage.removeAttribute("tabindex");
      stage.removeAttribute("aria-describedby");
      pointers.clear();
      stage.classList.remove("moving", "turning");
      homing = true; // se era stato spostato torna al suo posto
    } else {
      stage.tabIndex = 0;
      stage.setAttribute("aria-describedby", "cube-help");
    }
    wake();
  }

  /* ---------- Avvio ---------- */

  function fit() {
    const ratio = Math.min(2, devicePixelRatio || 1);
    width = stage.clientWidth;
    height = stage.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    home = { x: spot.offsetLeft + spot.clientWidth / 2, y: spot.offsetTop + spot.clientHeight / 2 };
    scale = Math.min(spot.clientWidth, spot.clientHeight) * 0.5 / REACH;
    shift(0, 0);
    draw();
  }

  try { if (sessionStorage.getItem("cube")) hint.classList.add("gone"); } catch { /* memoria non disponibile */ }
  new ResizeObserver(fit).observe(stage);
  calm.addEventListener("change", wake);
  phone.addEventListener("change", setMode);
  fit();
  setMode();
})();
