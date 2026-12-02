// Ordered (Bayer 8x8) dither texture, ported from the Dealflow hero
// (outreach-tracker/app/javascript/dither.js). When the canvas covers the
// slide it starts 48px after the copy, so it never sits behind text.
// On narrow screens the canvas is a block below the copy and fills it.
(() => {
  const BAYER = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,
    3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21].map(v => (v + 0.5) / 64);
  const CELL = 3;

  function hash(x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }

  const SCENES = {
    moon(x, y, ar) {
      const hill = 0.84 + 0.05 * Math.sin(x * 5 + 1) + 0.02 * Math.sin(x * 17);
      if (y > hill) return 0.97;
      const r = Math.hypot((x - 0.74) * ar, y - 0.98);
      if (r < 0.62) return 0.04 + 0.22 * noise(x * 14, y * 10) * (r / 0.62);
      return (0.16 + 0.48 * (1 - y * 0.35)) * (0.85 + 0.3 * noise(x * 6, y * 6));
    },
    waves(x, y, ar) {
      const w = 0.5 + 0.5 * Math.sin(x * 9 * ar + Math.sin(y * 7) * 2.2 + y * 4);
      return (0.12 + 0.62 * w) * (0.8 + 0.4 * noise(x * 5, y * 5));
    },
    hills(x, y, ar) {
      const h1 = 0.62 + 0.10 * Math.sin(x * 6 + 0.5), h2 = 0.78 + 0.07 * Math.sin(x * 9 + 2);
      if (y > h2) return 0.95;
      if (y > h1) return 0.45 + 0.15 * noise(x * 12, y * 12);
      if (Math.hypot((x - 0.86) * ar, y - 0.28) < 0.13) return 0;
      return (0.08 + 0.22 * (1 - y)) * (0.8 + 0.4 * noise(x * 7, y * 7));
    }
  };

  function draw(canvas) {
    const host = canvas.closest(".slide") || canvas.parentElement;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const w = Math.max(1, Math.round(rect.width / CELL)), h = Math.max(1, Math.round(rect.height / CELL));
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = getComputedStyle(canvas).getPropertyValue("--dither").trim() || "#0c1340";

    let start = 0;
    if (getComputedStyle(canvas).position === "absolute") {
      let textRight = rect.left;
      host.querySelectorAll("[data-dither-copy] > *").forEach(el => {
        const range = document.createRange(); range.selectNodeContents(el);
        textRight = Math.max(textRight, range.getBoundingClientRect().right);
      });
      start = Math.min(0.85, (textRight - rect.left + 48) / rect.width);
    }
    const end = Math.min(1, start + 0.22);
    const scene = SCENES[canvas.dataset.dither] || SCENES.moon, ar = w / h;

    for (let i = 0; i < w; i++) {
      const x = i / w;
      const k = Math.max(0, Math.min(1, (x - start) / (end - start)));
      const m = k * k * (3 - 2 * k);
      if (m <= 0) continue;
      for (let j = 0; j < h; j++) {
        if (scene(x, j / h, ar) * m > BAYER[(j % 8) * 8 + (i % 8)]) ctx.fillRect(i, j, 1, 1);
      }
    }
  }

  function drawAll() { document.querySelectorAll("canvas.dither[data-dither]").forEach(draw); }

  drawAll();
  if (document.fonts) document.fonts.ready.then(drawAll);
  let pending;
  window.addEventListener("resize", () => { clearTimeout(pending); pending = setTimeout(drawAll, 120); });
})();
