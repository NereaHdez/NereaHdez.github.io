// Tejido "H&E" dibujado por código (no es una lámina real): estroma rosa, núcleos morados,
// ductos normales, un ducto con lesión y un poco de grasa. Al pasar el ratón se enciende el
// mapa de atención por parches, como en un modelo MIL. Sin ratón, un escáner lo recorre solo.
(function () {
  const canvas = document.getElementById("tissue");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hint = document.getElementById("tissue-hint");

  // generador pseudoaleatorio con semilla: el tejido sale siempre igual
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  let W, H, dpr, tissue, ducts, P;

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = Math.round(r.width * dpr); H = Math.round(r.height * dpr);
    canvas.width = W; canvas.height = H;
    P = Math.round(26 * dpr); // tamaño de parche
    const s = Math.min(W, H);
    // ductos a la derecha (a la izquierda va el texto); uno con lesión
    ducts = [
      { x: 0.80, y: 0.36, r: 0.15, lesion: true },
      { x: 0.61, y: 0.74, r: 0.085, lesion: false },
      { x: 0.93, y: 0.80, r: 0.075, lesion: false },
      { x: 0.55, y: 0.20, r: 0.06, lesion: false },
      { x: 0.34, y: 0.88, r: 0.065, lesion: false },
      { x: 0.12, y: 0.12, r: 0.055, lesion: false },
    ].map(d => ({ ...d, cx: d.x * W, cy: d.y * H, R: d.r * s, ry: 0.8 + 0.25 * rnd() }));
    draw();
  }

  function nucleus(g, x, y, rx, ry, rot, dark) {
    g.beginPath();
    g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    const a = dark ? 0.92 : 0.78;
    g.fillStyle = `rgba(${58 + 30 * rnd()}, ${30 + 18 * rnd()}, ${95 + 40 * rnd()}, ${a})`;
    g.fill();
  }

  function draw() {
    seed = 7;
    tissue = document.createElement("canvas");
    tissue.width = W; tissue.height = H;
    const g = tissue.getContext("2d");

    // estroma: degradado rosa + fibras de colágeno
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#f4cfe0"); bg.addColorStop(0.5, "#eab3cc"); bg.addColorStop(1, "#f1c4d8");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.lineCap = "round";
    for (let i = 0; i < 260; i++) {
      const x = rnd() * W, y = rnd() * H, len = (40 + 120 * rnd()) * dpr, ang = 0.4 * gauss() - 0.3;
      g.strokeStyle = `rgba(${200 + 40 * rnd()}, ${90 + 50 * rnd()}, ${140 + 40 * rnd()}, ${0.18 + 0.2 * rnd()})`;
      g.lineWidth = (1 + 2.5 * rnd()) * dpr;
      g.beginPath(); g.moveTo(x, y);
      g.bezierCurveTo(x + len * 0.3 * Math.cos(ang), y + len * 0.3 * Math.sin(ang) + 10 * gauss(),
                      x + len * 0.7 * Math.cos(ang), y + len * 0.7 * Math.sin(ang) + 10 * gauss(),
                      x + len * Math.cos(ang), y + len * Math.sin(ang));
      g.stroke();
    }

    // grasa: celdas blancas poligonales abajo a la izquierda
    for (let i = 0; i < 26; i++) {
      const x = W * (0.02 + 0.22 * rnd()), y = H * (0.55 + 0.45 * rnd()), r = (16 + 16 * rnd()) * dpr;
      g.beginPath();
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2, rr = r * (0.85 + 0.25 * rnd());
        k ? g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)) : g.moveTo(x + rr * Math.cos(a), y + rr * Math.sin(a));
      }
      g.closePath(); g.fillStyle = "rgba(255,250,252,0.92)"; g.fill();
      g.strokeStyle = "rgba(205,120,160,0.55)"; g.lineWidth = 1.2 * dpr; g.stroke();
    }

    // núcleos del estroma: alargados y dispersos
    for (let i = 0; i < 520; i++) {
      const x = rnd() * W, y = rnd() * H;
      if (ducts.some(d => Math.hypot(x - d.cx, (y - d.cy) / d.ry) < d.R * 1.15)) continue;
      nucleus(g, x, y, (2.2 + 2 * rnd()) * dpr, (0.9 + 0.7 * rnd()) * dpr, gauss(), false);
    }

    // ductos
    for (const d of ducts) {
      // luz
      g.beginPath(); g.ellipse(d.cx, d.cy, d.R * 0.98, d.R * 0.98 * d.ry, 0, 0, Math.PI * 2);
      g.fillStyle = d.lesion ? "rgba(236,190,215,0.95)" : "rgba(253,246,250,0.95)"; g.fill();
      // membrana basal
      g.strokeStyle = "rgba(190,90,140,0.55)"; g.lineWidth = 2 * dpr; g.stroke();
      // dos capas de células en el borde (epitelio + mioepitelio)
      const n = Math.round(d.R * 2 * Math.PI / (6.5 * dpr));
      for (const layer of [1.0, 0.86]) {
        for (let k = 0; k < n; k++) {
          const a = (k / n) * Math.PI * 2 + 0.02 * gauss();
          const x = d.cx + d.R * layer * Math.cos(a), y = d.cy + d.R * layer * d.ry * Math.sin(a);
          nucleus(g, x, y, (2.6 + 0.8 * rnd()) * dpr, (2.0 + 0.6 * rnd()) * dpr, a, true);
        }
      }
      if (d.lesion) {
        // lesión: la luz se llena de células apiñadas con huecos redondos (patrón cribiforme)
        const holes = Array.from({ length: 7 }, () => {
          const a = rnd() * Math.PI * 2, rr = d.R * 0.55 * Math.sqrt(rnd());
          return { x: d.cx + rr * Math.cos(a), y: d.cy + rr * d.ry * Math.sin(a), r: d.R * (0.07 + 0.06 * rnd()) };
        });
        for (let i = 0; i < 900; i++) {
          const a = rnd() * Math.PI * 2, rr = d.R * 0.8 * Math.sqrt(rnd());
          const x = d.cx + rr * Math.cos(a), y = d.cy + rr * d.ry * Math.sin(a);
          if (holes.some(h => Math.hypot(x - h.x, y - h.y) < h.r)) continue;
          nucleus(g, x, y, (2.6 + 1.6 * rnd()) * dpr, (2.1 + 1.2 * rnd()) * dpr, gauss(), true);
        }
        for (const h of holes) {
          g.beginPath(); g.arc(h.x, h.y, h.r * 0.9, 0, Math.PI * 2);
          g.fillStyle = "rgba(253,246,250,0.9)"; g.fill();
        }
      }
    }
    // pequeño desenfoque de escáner
    g.globalCompositeOperation = "soft-light";
    g.fillStyle = "rgba(120,60,140,0.08)"; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "source-over";
  }

  // atención del "modelo": alta en la lesión, algo en el epitelio normal, casi nada en el estroma
  function attention(x, y) {
    let a = 0.03;
    for (const d of ducts) {
      const dist = Math.hypot(x - d.cx, (y - d.cy) / d.ry) / d.R;
      a = Math.max(a, d.lesion ? Math.exp(-Math.pow(dist / 0.95, 4)) : 0.3 * Math.exp(-Math.pow((dist - 0.93) / 0.18, 2)));
    }
    return a;
  }

  function heatColor(a, alpha) {
    // de transparente a naranja y a rojo
    const r = 240 - 30 * a, gch = 170 - 140 * a, b = 60 - 20 * a;
    return `rgba(${r | 0},${gch | 0},${b | 0},${alpha})`;
  }

  let mouse = null, lastMove = -1e9, t0 = performance.now();
  canvas.addEventListener("pointermove", e => {
    const r = canvas.getBoundingClientRect();
    mouse = { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
    lastMove = performance.now();
    if (hint) hint.style.opacity = 0;
    if (reduce) frame(performance.now());
  });
  canvas.addEventListener("pointerleave", () => { mouse = null; });

  function frame(now) {
    ctx.drawImage(tissue, 0, 0);
    let c = mouse;
    if (!c || now - lastMove > 2500) {
      // escáner automático: recorre el tejido despacio
      const t = (now - t0) / 1000;
      c = { x: W * (0.62 + 0.3 * Math.sin(t * 0.37)), y: H * (0.5 + 0.38 * Math.sin(t * 0.53 + 1.2)) };
    }
    const R = 150 * dpr;
    const i0 = Math.max(0, Math.floor((c.x - R) / P)), i1 = Math.min(Math.ceil(W / P), Math.ceil((c.x + R) / P));
    const j0 = Math.max(0, Math.floor((c.y - R) / P)), j1 = Math.min(Math.ceil(H / P), Math.ceil((c.y + R) / P));
    let best = null;
    for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) {
      const px = i * P + P / 2, py = j * P + P / 2;
      const fall = Math.max(0, 1 - Math.hypot(px - c.x, py - c.y) / R);
      if (!fall) continue;
      const a = attention(px, py);
      ctx.fillStyle = heatColor(a, Math.min(0.78, a * 0.95) * fall);
      ctx.fillRect(i * P, j * P, P, P);
      ctx.strokeStyle = `rgba(255,255,255,${0.25 * fall})`; ctx.lineWidth = 1;
      ctx.strokeRect(i * P + 0.5, j * P + 0.5, P - 1, P - 1);
      if (c.x >= i * P && c.x < (i + 1) * P && c.y >= j * P && c.y < (j + 1) * P) best = { i, j, a };
    }
    if (best && mouse && now - lastMove < 2500) {
      ctx.strokeStyle = "#3a2466"; ctx.lineWidth = 2 * dpr;
      ctx.strokeRect(best.i * P, best.j * P, P, P);
      const label = `attention ${best.a.toFixed(2)}`;
      ctx.font = `${13 * dpr}px "Source Sans 3", sans-serif`;
      const w = ctx.measureText(label).width + 14 * dpr;
      const lx = Math.min(W - w - 4, best.i * P + P + 6 * dpr), ly = Math.max(4, best.j * P - 26 * dpr);
      ctx.fillStyle = "rgba(253,248,250,0.92)"; ctx.fillRect(lx, ly, w, 22 * dpr);
      ctx.fillStyle = "#3a2466"; ctx.fillText(label, lx + 7 * dpr, ly + 15.5 * dpr);
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  layout();
  window.addEventListener("resize", () => { clearTimeout(window.__tr); window.__tr = setTimeout(layout, 150); });
  if (reduce) frame(performance.now()); else requestAnimationFrame(frame);
})();
