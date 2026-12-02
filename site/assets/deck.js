// Slide navigation for a page that also reads as a document.
// Arrows / PageUp / PageDown / Space move between <section class="slide">,
// F toggles fullscreen, I (or Esc) opens the index. No dependencies.
(() => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  if (!slides.length) return;

  const counter = document.querySelector("[data-counter]");
  const bar = document.querySelector("[data-progress]");
  const toc = document.getElementById("toc");
  const tocList = toc && toc.querySelector("ol");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = n => String(n).padStart(2, "0");
  const total = slides.length;
  let current = -1;
  let target = null;
  let settle;

  // Optional: <html data-repo="https://github.com/user/repo"> turns the
  // relative links to the repo's Markdown files into GitHub links.
  const repo = (document.documentElement.dataset.repo || "").replace(/\/$/, "");
  document.querySelectorAll('a[href^="../"]').forEach(a => {
    const path = a.getAttribute("href").slice(3);
    if (repo) a.href = `${repo}/${path.endsWith("/") || !path.includes(".") ? "tree" : "blob"}/main/${path}`;
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = "_blank"; a.rel = "noopener"; });

  // Index overlay, built from each slide's data-title.
  if (tocList) {
    tocList.innerHTML = slides.map((s, i) =>
      `<li><a href="#${s.id}" data-i="${i}"><span>${pad(i + 1)}</span>${s.dataset.title || s.id}</a></li>`
    ).join("");
    tocList.addEventListener("click", e => {
      const a = e.target.closest("a[data-i]");
      if (!a) return;
      e.preventDefault();
      closeToc();
      go(Number(a.dataset.i), true);
    });
  }

  function locate() {
    const line = window.innerHeight * 0.35;
    let idx = 0;
    for (let i = 0; i < total; i++) {
      if (slides[i].getBoundingClientRect().top <= line) idx = i;
      else break;
    }
    return idx;
  }

  function render(idx) {
    if (idx === current) return;
    current = idx;
    if (counter) counter.textContent = `${pad(idx + 1)} / ${pad(total)}`;
    if (bar) bar.style.transform = `scaleX(${(idx + 1) / total})`;
    document.body.classList.toggle("on-dark", slides[idx].classList.contains("slide--dark"));
    document.body.classList.toggle("on-cover", slides[idx].classList.contains("slide--cover"));
    const id = slides[idx].id;
    if (id && location.hash !== `#${id}`) {
      try { history.replaceState(null, "", `#${id}`); } catch (e) { /* file:// in some browsers */ }
    }
    if (tocList) tocList.querySelectorAll("a").forEach((a, i) => a.setAttribute("aria-current", i === idx ? "true" : "false"));
  }

  function go(idx, instant) {
    idx = Math.max(0, Math.min(total - 1, idx));
    target = idx;
    slides[idx].scrollIntoView({ behavior: instant || reduceMotion ? "auto" : "smooth", block: "start" });
    render(idx);
    clearTimeout(settle);
    settle = setTimeout(() => { target = null; }, 900);
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (target === null) render(locate());
    });
    clearTimeout(settle);
    settle = setTimeout(() => { target = null; render(locate()); }, 160);
  }, { passive: true });

  const overflowsBelow = s => s.getBoundingClientRect().bottom > window.innerHeight + 4;
  const overflowsAbove = s => s.getBoundingClientRect().top < -4;

  function next() { go((target ?? current) + 1); }
  function prev() {
    const base = target ?? current;
    if (target === null && overflowsAbove(slides[base])) go(base);
    else go(base - 1);
  }

  function openToc() { if (toc) { toc.hidden = false; const a = toc.querySelector('[aria-current="true"]') || toc.querySelector("a"); a && a.focus(); } }
  function closeToc() { if (toc) toc.hidden = true; }
  document.querySelectorAll("[data-toc-open]").forEach(b => b.addEventListener("click", openToc));
  document.querySelectorAll("[data-toc-close]").forEach(b => b.addEventListener("click", closeToc));

  function toggleFullscreen() {
    const el = document.documentElement;
    if (!document.fullscreenElement) (el.requestFullscreen || el.webkitRequestFullscreen || (() => {})).call(el);
    else (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  }

  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;

    if (toc && !toc.hidden) {
      if (e.key === "Escape" || e.key === "i" || e.key === "I") { e.preventDefault(); closeToc(); }
      return;
    }

    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
        e.preventDefault(); next(); break;
      case " ":
        e.preventDefault(); e.shiftKey ? prev() : next(); break;
      case "ArrowLeft":
      case "PageUp":
        e.preventDefault(); prev(); break;
      case "ArrowDown":
        if (target === null && overflowsBelow(slides[current])) return; // let the page scroll
        e.preventDefault(); next(); break;
      case "ArrowUp":
        if (target === null && overflowsAbove(slides[current])) return;
        e.preventDefault(); prev(); break;
      case "Home":
        e.preventDefault(); go(0); break;
      case "End":
        e.preventDefault(); go(total - 1); break;
      case "f":
      case "F":
        e.preventDefault(); toggleFullscreen(); break;
      case "i":
      case "I":
      case "Escape":
        e.preventDefault(); openToc(); break;
    }
  });

  // In-page links (agenda, superpowers index) use the same navigation.
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.closest("#toc")) return;
    const idx = slides.findIndex(s => `#${s.id}` === a.getAttribute("href"));
    if (idx < 0) return;
    e.preventDefault();
    go(idx);
  });

  // Respect a #slide in the URL before the first render rewrites the hash.
  const initial = slides.findIndex(s => `#${s.id}` === location.hash);
  if (initial > 0) {
    slides[initial].scrollIntoView({ block: "start" });
    render(initial);
  } else {
    render(locate());
  }
})();
