
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const isFine = window.matchMedia("(pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("scrollRestoration" in history) history.scrollRestoration = "manual";


const projects = [
  {
    title: "Portfolio Website",
    cat: "PORTFOLIO",
    desc: "Website untuk memperkenalkan diri, menampilkan kemampuan, dan mengumpulkan project yang pernah saya buat.",
    url: "https://meshaalparis-dev.github.io/portofolio/",
    tags: ["HTML", "CSS", "JS"],
    g: ["#"],
  },
  {
    title: "SummitX",
    cat: "E-COMMERCE",
    desc: "Website toko online untuk menampilkan produk dan mencoba alur keranjang belanja.",
    url: "https://meshaalparis-dev.github.io/simmitx/",
    tags: ["Produk", "Keranjang"],
    g: ["#"],
  },
  {
    title: "Finora",
    cat: "FINANCE TOOL",
    desc: "Aplikasi pencatatan keuangan untuk mengelola pemasukan, pengeluaran, tabungan, dan tagihan.",
    url: "https://meshaalparis-dev.github.io/keuwangan/",
    tags: ["Dashboard", "Tracker"],
    g: ["#"],
  },
  {
    title: "PulseFit",
    cat: "FITNESS",
    desc: "Website bertema fitness untuk menyusun jadwal latihan dan mencatat aktivitas olahraga.",
    url: "https://meshaalparis-dev.github.io/pulsefit/",
    tags: ["Fitness", "Web App"],
    g: ["#"],
  },
  {
    title: "Smile Day",
    cat: "COFFEE SHOP",
    desc: "Website coffee shop dengan informasi menu, suasana, dan tampilan yang terinspirasi dari kedai kopi.",
    url: "https://meshaalparis-dev.github.io/modern_smileday/#home",
    tags: ["Landing Page", "Café"],
    g: ["#"],
  },
  {
    title: "MR OU",
    cat: "STREETWEAR",
    desc: "Website fashion untuk menampilkan koleksi pakaian dan perlengkapan outfit.",
    url: "https://meshaalparis-dev.github.io/premium-fashion-e-commerce-website/",
    tags: ["Fashion", "E-Commerce"],
    g: ["#"],
  },
  {
    title: "Vitara",
    cat: "COSMETIC",
    desc: "Website bertema beauty untuk menampilkan produk kosmetik dengan gaya visual yang lembut.",
    url: " https://meshaalparis-dev.github.io/vitara/",
    tags: ["Beauty", "Landing Page"],
    g: ["#"],
  },
];

const heroWords = ["web development", "RPL student", "learning by doing", "building websites"];

const terminalLines = [
  { cmd: true, text: "whoami" },
  { cmd: false, text: "paris — siswa RPL @ SMK Averroes Digital Islamic School" },
  { cmd: true, text: "cat stack.txt" },
  { cmd: false, text: "HTML · CSS · JavaScript · PHP · MySQL · Tailwind" },
  { cmd: true, text: "systemctl status learning" },
  { cmd: false, text: "● learning.service - Sedang berjalan" },
  { cmd: false, text: "   Active: belajar dan mengerjakan project" },
  { cmd: true, text: "echo $GOAL" },
  { cmd: false, text: "terus belajar dan jadi lebih baik" },
];


$$("img.photo").forEach((img) => {
  const fail = () => img.parentElement.classList.add("nophoto");
  img.addEventListener("error", fail);
  if (img.complete && img.naturalWidth === 0) fail();
});


let lenis = null;
if (window.Lenis && !reduceMotion) {
  lenis = new window.Lenis({ lerp: 0.09 });
  const raf = (t) => {
    lenis.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
} else {
  document.documentElement.classList.add("no-lenis");
}

function lockScroll(lock) {
  if (lenis) lock ? lenis.stop() : lenis.start();
  document.documentElement.classList.toggle("locked", lock);
}
function scrollToTarget(t) {
  if (lenis) lenis.scrollTo(t, { force: true, duration: 1.4 });
  else t.scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const hash = a.getAttribute("href");
  if (hash.length < 2) return;
  const target = $(hash);
  if (!target) return;
  e.preventDefault();
  scrollToTarget(target);
});

$("#toTop").addEventListener("click", () => {
  if (lenis) lenis.scrollTo(0, { force: true, duration: 2 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
});


lockScroll(true);
window.scrollTo(0, 0);

(function preloader() {
  const count = $("#plCount");
  const pre = $("#preloader");
  const t0 = performance.now();
  const tick = (t) => {
    const p = Math.min((t - t0) / 1800, 1);
    count.textContent = String(Math.floor(p * 100)).padStart(2, "0");
    if (p < 1) requestAnimationFrame(tick);
    else {
      pre.classList.add("out");
      setTimeout(onReady, 350);
      setTimeout(() => pre.remove(), 1300);
    }
  };
  requestAnimationFrame(tick);
})();

function onReady() {
  lockScroll(false);
  initReveal();
  initCounters();
}


function initReveal() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  $$("[data-reveal]").forEach((el) => io.observe(el));
}

function initCounters() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target;
        const to = +el.dataset.count;
        const suffix = el.dataset.suffix || "";
        const pad = el.dataset.pad === undefined ? 2 : +el.dataset.pad;
        const t0 = performance.now();
        const step = (t) => {
          const p = Math.min((t - t0) / 1600, 1);
          el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3)))).padStart(pad, "0") + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    { threshold: 0.4 },
  );
  $$("[data-count]").forEach((el) => io.observe(el));
}


if (isFine) {
  document.documentElement.classList.add("has-cursor");
  const dot = $("#cursorDot");
  const ring = $("#cursorRing");
  const label = $("#cursorLabel");
  let x = -100, y = -100, rx = -100, ry = -100;

  window.addEventListener("mousemove", (e) => {
    x = e.clientX;
    y = e.clientY;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
  });
  window.addEventListener("mouseover", (e) => {
    const t = e.target;
    const c = t.closest("[data-cursor]");
    label.textContent = c ? c.dataset.cursor : "";
    ring.classList.toggle("has-label", !!c);
    ring.classList.toggle("hover", !!t.closest("a,button,[data-hover]"));
  });
  const loop = () => {
    rx += (x - rx) * 0.16;
    ry += (y - ry) * 0.16;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  };
  loop();
}


const clockEl = $("#clock");
function tickClock() {
  const t = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta", hour12: false });
  clockEl.textContent = t;
  $$(".sys-time").forEach((el) => (el.textContent = t));
}

const menu = $("#menu");
const menuText = $("#menuText");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menu.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("menu-open", open);
  menuText.textContent = open ? "Close" : "Menu";
  lockScroll(open);
}
$("#menuBtn").addEventListener("click", () => setMenu(!menu.classList.contains("open")));
$$(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
window.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));


$$(".marquee").forEach((m) => {
  m.style.setProperty("--s", (m.dataset.speed || 30) + "s");
  const row = m.firstElementChild;
  const base = [...row.children];
  let guard = 0;
  while (row.offsetWidth < window.innerWidth * 1.1 && guard++ < 8) {
    base.forEach((n) => row.appendChild(n.cloneNode(true)));
  }
  const copy = row.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  m.appendChild(copy);
});
tickClock();
setInterval(tickClock, 1000);


(function particles() {
  const c = $("#particles");
  const ctx = c.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const gap = 34;
  let w = 0, h = 0, visible = true;
  const mouse = { x: -9999, y: -9999 };
  let pts = [];

  function resize() {
    const r = c.getBoundingClientRect();
    w = r.width;
    h = r.height;
    c.width = w * dpr;
    c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = [];
    for (let y = gap / 2; y < h; y += gap)
      for (let x = gap / 2; x < w; x += gap) pts.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
  }
  function loop() {
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 160 && dist > 0.1) {
          const f = (160 - dist) / 160;
          p.vx += (dx / dist) * f * 2.4;
          p.vy += (dy / dist) * f * 2.4;
        }
        p.vx += (p.ox - p.x) * 0.06;
        p.vy += (p.oy - p.y) * 0.06;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;
        const near = Math.max(0, 1 - dist / 240);
        const disp = Math.hypot(p.x - p.ox, p.y - p.oy);
        ctx.fillStyle = near > 0.02 ? `rgba(212,255,58,${0.16 + near * 0.84})` : "rgba(242,239,233,0.13)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1 + near * 1.8 + disp * 0.05, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  }
  resize();
  loop();
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(c);
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
})();

(function scramble() {
  const el = $("#scramble");
  const chars = "!<>-_\\/[]{}—=+*^?#";
  let idx = 0, raf = 0;

  function run(from, to) {
    const len = Math.max(from.length, to.length);
    const q = Array.from({ length: len }, (_, i) => {
      const start = Math.floor(Math.random() * 14);
      return { from: from[i] || "", to: to[i] || "", start, end: start + 10 + Math.floor(Math.random() * 14) };
    });
    let frame = 0;
    const update = () => {
      let out = "", done = 0;
      for (const o of q) {
        if (frame >= o.end) {
          done++;
          out += o.to;
        } else if (frame >= o.start) out += chars[Math.floor(Math.random() * chars.length)];
        else out += o.from;
      }
      el.textContent = out;
      if (done === len) setTimeout(next, 2600);
      else {
        frame++;
        raf = requestAnimationFrame(update);
      }
    };
    update();
  }
  function next() {
    const prev = heroWords[idx];
    idx = (idx + 1) % heroWords.length;
    run(prev, heroWords[idx]);
  }
  el.textContent = heroWords[0];
  setTimeout(next, 3400);
})();

(function tilt() {
  const el = $("#tilt");
  const glare = $("#glare");
  if (!isFine) return;
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 14}deg) rotateX(${(0.5 - py) * 14}deg) scale3d(1.02,1.02,1.02)`;
    glare.style.opacity = 1;
    glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,.16), transparent 55%)`;
  });
  el.addEventListener("mouseleave", () => {
    el.style.transform = "";
    glare.style.opacity = 0;
  });
})();

$$("[data-magnetic]").forEach((el) => {
  const k = parseFloat(el.dataset.magnetic) || 0.3;
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * k}px,${(e.clientY - (r.top + r.height / 2)) * k}px)`;
  });
  el.addEventListener("mouseleave", () => (el.style.transform = ""));
});

$$(".spot").forEach((el) =>
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  }),
);


const scrollText = $("#scrollText");
scrollText.innerHTML = scrollText.textContent
  .trim()
  .split(/\s+/)
  .map((w) => `<span>${w}</span>`)
  .join(" ");
const words = [...scrollText.children];

function updateScrollText() {
  const r = scrollText.getBoundingClientRect();
  const vh = window.innerHeight;
  const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.25), 0, 1);
  const n = Math.round(p * words.length);
  words.forEach((w, i) => w.classList.toggle("on", i < n));
}


(function terminal() {
  const box = $("#terminal");
  const body = $("#termBody");
  const total = terminalLines.reduce((a, l) => a + l.text.length, 0);
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let n = 0;

  function render() {
    let start = 0;
    const rows = [];
    terminalLines.forEach((l, i) => {
      const begin = start;
      start += l.text.length;
      if (i > 0 && n <= begin) return;
      const shown = clamp(n - begin, 0, l.text.length);
      rows.push({ cmd: l.cmd, txt: esc(l.text.slice(0, shown)) });
    });
    body.innerHTML = rows
      .map((r, i) => {
        const caret = i === rows.length - 1 ? '<span class="caret"></span>' : "";
        return r.cmd
          ? `<div class="t-cmd"><span class="prompt">paris@smk:~$ </span>${r.txt}${caret}</div>`
          : `<div class="t-out">${r.txt}${caret}</div>`;
      })
      .join("");
  }
  render();

  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const id = setInterval(() => {
        if (n >= total) return clearInterval(id);
        n++;
        render();
      }, 28);
    },
    { threshold: 0.3 },
  );
  io.observe(box);
})();


const track = $("#projTrack");
const outer = $("#projOuter");
const projBar = $("#projBar");
const projIdx = $("#projIdx");

track.innerHTML =
  projects
    .map(
      (p, i) => `
  <a class="pcard" href="${p.url}" target="_blank" rel="noopener noreferrer" data-cursor="Open">
    <div class="pchrome">
      <i style="background:#ff5f56"></i><i style="background:#ffbd2e"></i><i style="background:#27c93f"></i>
      <span>${p.url.replace("https://", "")}</span>
    </div>
    <div class="live" style="background:linear-gradient(135deg,${p.g[0]},${p.g[1]},${p.g[2]})"
         data-url="${p.url}" data-title="${p.title}">
      <div class="live-title">${p.title}</div>
    </div>
    <div class="pbody">
      <div class="prow"><span class="acid">// ${String(i + 1).padStart(2, "0")}</span><span>${p.cat}</span></div>
      <div class="ptitle"><h3>${p.title}</h3><span class="parrow">↗</span></div>
      <p class="pdesc">${p.desc}</p>
      <div class="chips">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
    </div>
  </a>`,
    )
    .join("") +
  `
  <a class="pend" href="https://github.com/meshaalparis-dev" target="_blank" rel="noopener noreferrer" data-cursor="GitHub">
    <span>// More_</span>
    <span>Lihat <span class="serif">lebih banyak</span> di GitHub</span>
    <span>↗</span>
  </a>`;

const liveIO = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      liveIO.unobserve(e.target);
      const f = document.createElement("iframe");
      f.src = e.target.dataset.url;
      f.title = e.target.dataset.title;
      f.tabIndex = -1;
      f.addEventListener("load", () => f.classList.add("ready"));
      e.target.appendChild(f);
    }),
  { rootMargin: "0px 700px 0px 700px" },
);
const liveRO = new ResizeObserver((entries) =>
  entries.forEach((e) => e.target.style.setProperty("--sc", e.target.clientWidth / 1280)),
);
$$(".live").forEach((el) => {
  liveIO.observe(el);
  liveRO.observe(el);
});

function measureProjects() {
  const dist = Math.max(track.offsetWidth - window.innerWidth, 0);
  outer.style.height = dist + window.innerHeight + "px";
}
function updateProjects() {
  const top = outer.getBoundingClientRect().top;
  const total = outer.offsetHeight - window.innerHeight;
  const p = total > 0 ? clamp(-top / total, 0, 1) : 0;
  const dist = Math.max(track.offsetWidth - window.innerWidth, 0);
  track.style.transform = `translate3d(${-p * dist}px,0,0)`;
  projBar.style.transform = `scaleX(${p})`;
  const i = Math.min(projects.length - 1, Math.round(p * (projects.length - 1)));
  projIdx.textContent = String(i + 1).padStart(2, "0");
}


const progress = $("#progress");
let ticking = false;
function onScroll() {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
  updateScrollText();
  updateProjects();
  ticking = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
function onResize() {
  measureProjects();
  onScroll();
}
window.addEventListener("resize", onResize);
window.addEventListener("load", onResize);
new ResizeObserver(onResize).observe(track);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
onResize();

/* ==========================================
   PARIS. — SKILL ANALYTICS INTERACTION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const dashboard = document.querySelector(".skill-analytics");

    if (!dashboard) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // ======================================
    // 1. COUNT UP ANIMATION
    // ======================================

    function animateNumber(element) {

        const target = parseInt(element.textContent, 10);

        if (isNaN(target)) return;

        if (reducedMotion) return;

        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const ease = 1 - Math.pow(1 - progress, 4);

            const current = Math.floor(target * ease);

            element.textContent =
                current + (element.classList.contains("sa-value") ? "%" : "");

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent =
                    target + (element.classList.contains("sa-value") ? "%" : "");
            }
        }

        requestAnimationFrame(update);
    }

    // ======================================
    // 2. DASHBOARD SCROLL REVEAL
    // ======================================

    function startDashboard() {

        if (dashboard.classList.contains("sa-visible")) return;

        dashboard.classList.add("sa-visible");

        // Animate all graph percentages
        dashboard.querySelectorAll(".sa-value").forEach((item, index) => {

            setTimeout(() => {
                animateNumber(item);
            }, index * 100);

        });

        // Animate overall performance
        const overall = dashboard.querySelector(".sa-score strong");

        if (overall) {
            animateNumber(overall);
        }
    }

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    startDashboard();

                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.2
        });

        observer.observe(dashboard);

    } else {

        startDashboard();

    }

    // ======================================
    // 3. HOVER INTERACTION
    // ======================================

    const cards = dashboard.querySelectorAll(
        ".sa-chart-card, .sa-summary, .sa-breakdown"
    );

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("sa-hovered");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("sa-hovered");
        });

    });

});
  
