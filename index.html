/* ============ EDIT ME ============ */
const CONFIG = {
  name: "Buji",
  date: "Birthday",
  from: "Jeshu",
  finalLine: "May this year bring you countless little reasons to smile, Buji.",
  photos: [
    { src: "photo1.jpg", caption: "memory 1", emoji: "🧸", track: "slideshow.mp3" },
    { src: "photo2.jpg", caption: "memory 2", emoji: "🐰", track: "slideshow.mp3" },
    { src: "photo3.jpg", caption: "memory 3", emoji: "🧸", track: "slideshow.mp3" },
    { src: "photo4.jpg", caption: "memory 4", emoji: "🐰", track: "slideshow.mp3" },
    { src: "photo5.jpg", caption: "memory 5", emoji: "🧸", track: "slideshow.mp3" },
    { src: "photo6.jpg", caption: "memory 6", emoji: "🐰", track: "slideshow.mp3" },
    { src: "photo7.jpg", caption: "memory 7", emoji: "🧸", track: "slideshow.mp3" },
    { src: "photo8.jpg", caption: "memory 8", emoji: "🐰", track: "slideshow2.mp3" },
    { src: "photo9.jpg", caption: "memory 9", emoji: "🧸", track: "slideshow2.mp3" },
    { src: "photo10.jpg", caption: "memory 10", emoji: "🐰", track: "slideshow2.mp3" },
    { src: "photo11.jpg", caption: "memory 11", emoji: "🧸", track: "slideshow2.mp3" },
    { src: "photo12.jpg", caption: "memory 12", emoji: "🐰", track: "slideshow2.mp3" },
    { src: "photo13.jpg", caption: "memory 13", emoji: "🧸", track: "slideshow2.mp3" },
    { src: "photo14.jpg", caption: "memory 14", emoji: "🐰", track: "slideshow2.mp3" },
    { src: "photo15.jpg", caption: "memory 15", emoji: "🧸", track: "slideshow2.mp3" }
  ],
  letter: [
    "Happy birthday, Buji.",
    "I wanted to make you something that felt a little like you — warm, a bit silly, and full of tiny surprises. So here it is: a small corner of the internet that exists only because you do.",
    "Thank you for every late-night talk, every ridiculous inside joke, every time you showed up without being asked. You make ordinary days feel like something worth remembering.",
    "This year, I hope you get the slow mornings, the loud laughs, the good news you've been waiting for, and at least one perfect slice of cake.",
    "Whatever you wished for back there — I hope it finds you soon. And if it takes a little while, I'll be right here, cheering the loudest.",
    "Happy birthday. Today is all yours."
  ],
  music: "slideshow.mp3"
};
/* ================================== */

const q = new URLSearchParams(location.search);
const name = (q.get("name") || CONFIG.name).slice(0, 30);
const from = (q.get("from") || CONFIG.from).slice(0, 60);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

document.title = `Happy Birthday, ${name}!`;
$$("[data-name]").forEach(e => e.textContent = name);
$("#dateChip").textContent = "🎂 " + (q.get("date") || CONFIG.date);
$("#sign").textContent = "— " + from;
$("#finalLine").textContent = CONFIG.finalLine;
$("#letterBody").innerHTML = CONFIG.letter.map(() => `<p></p>`).join("");
$$("#letterBody p").forEach((p, i) => p.textContent = CONFIG.letter[i]);

const sets = [
  { label: "Photos 1–7 (slideshow.mp3)", track: "slideshow.mp3", items: CONFIG.photos.slice(0, 7) },
  { label: "Photos 8–15 (slideshow2.mp3)", track: "slideshow2.mp3", items: CONFIG.photos.slice(7) }
];
let activeSet = 0;

function ensurePhotoControls() {
  const memScene = $("#s-memories");
  const polaroidsEl = $("#polaroids");
  if (!memScene || !polaroidsEl || $("#photoSetSwitcher")) return;

  const switcher = document.createElement("div");
  switcher.id = "photoSetSwitcher";
  switcher.style.display = "flex";
  switcher.style.gap = "8px";
  switcher.style.flexWrap = "wrap";
  switcher.style.justifyContent = "center";

  sets.forEach((set, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn ghost";
    btn.style.marginTop = "0";
    btn.style.padding = "8px 14px";
    btn.style.fontSize = ".85rem";
    btn.textContent = set.label;
    btn.addEventListener("click", () => renderPhotoSet(idx, true));
    switcher.appendChild(btn);
  });

  memScene.insertBefore(switcher, polaroidsEl);
}

function renderPhotoSet(idx, switchTrack = false) {
  activeSet = idx;
  const currentSet = sets[idx];
  const polaroidsEl = $("#polaroids");
  if (!currentSet || !polaroidsEl) return;

  polaroidsEl.innerHTML = currentSet.items
    .map(() => `<div class="polaroid"><div class="ph"></div><span></span></div>`)
    .join("");

  polaroidsEl.querySelectorAll(".polaroid").forEach((el, i) => {
    const p = currentSet.items[i];
    const ph = el.querySelector(".ph");
    if (p.src) {
      const im = new Image();
      im.src = p.src;
      im.alt = p.caption;
      im.onerror = () => {
        im.remove();
        ph.textContent = p.emoji || "🧸";
      };
      ph.appendChild(im);
    } else {
      ph.textContent = p.emoji || "🧸";
    }
    el.querySelector("span").textContent = p.caption;
  });

  $$("#photoSetSwitcher button").forEach((b, i) => {
    b.style.outline = i === idx ? "2px solid var(--rose)" : "none";
  });

  if (switchTrack && currentSet.track) {
    playTrack(currentSet.track);
  }
}

ensurePhotoControls();
renderPhotoSet(0, false);

/* ---------- scene engine ---------- */
const order = ["intro", "dark", "hello", "cake", "wish", "memories", "letter", "final"];
const themes = {
  intro: "cream",
  dark: "dark",
  hello: "stripes",
  cake: "cream",
  wish: "cream",
  memories: "cream",
  letter: "paper",
  final: "pink"
};
let current = 0;

function go(i) {
  $$(".scene").forEach(s => s.classList.remove("active"));
  current = i;
  const id = order[i];
  $("#s-" + id).classList.add("active");
  document.body.dataset.theme = themes[id];
  if (id === "memories") {
    renderPhotoSet(activeSet, true);
  }
  if (id === "final") {
    burst(220);
    setTimeout(() => burst(120), 900);
  }
  const l = $("#s-letter .paper");
  if (l) l.scrollTop = 0;
}
document.body.dataset.theme = "cream";

$$("[data-next]").forEach(b => b.addEventListener("click", () => {
  const id = order[current];
  if (id === "intro") {
    $("#envelope").classList.add("open");
    b.disabled = true;
    setTimeout(() => { go(1); b.disabled = false; }, 1900);
    startMusic();
  } else if (id === "dark") {
    document.body.dataset.theme = "lit";
    b.disabled = true;
    setTimeout(() => { go(2); b.disabled = false; }, 1500);
  } else {
    go(current + 1);
  }
}));

/* ---------- cake cut ---------- */
const wrap = $("#cakeWrap"), line = $("#cutLine"), svg = $("#cake");
let dragging = false, startY = 0, cut = false;

function svgY(e) {
  const r = svg.getBoundingClientRect();
  return (e.clientY - r.top) / r.height * 230;
}

wrap.addEventListener("pointerdown", e => {
  if (cut) return;
  dragging = true;
  startY = svgY(e);
  wrap.setPointerCapture(e.pointerId);
  $("#hintHand").style.display = "none";
});

wrap.addEventListener("pointermove", e => {
  if (!dragging || cut) return;
  const y = Math.max(0, Math.min(225, svgY(e)));
  if (y > startY) {
    line.setAttribute("y1", startY);
    line.setAttribute("y2", y);
  }
  if (startY < 90 && y > 190) doCut();
});

wrap.addEventListener("pointerup", () => {
  dragging = false;
  if (!cut) {
    line.setAttribute("y2", line.getAttribute("y1"));
  }
});

wrap.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") doCut();
});
wrap.tabIndex = 0;

function doCut() {
  if (cut) return;
  cut = true;
  dragging = false;
  line.setAttribute("y1", 0);
  line.setAttribute("y2", 225);
  setTimeout(() => {
    wrap.classList.add("cut", "done");
    line.style.opacity = 0;
  }, 150);
  $("#cakeKicker").textContent = "Cake time 🎉";
  $("#cakeTitle").textContent = "You did it!";
  $("#cakeSub").textContent = "The first slice is always the sweetest one.";
  $("#wishBtn").classList.remove("hide");
  burst(70);
}

/* ---------- wish ---------- */
$("#wishDone").addEventListener("click", function () {
  if (this.dataset.done) {
    go(current + 1);
    return;
  }
  this.dataset.done = 1;
  $("#s-wish").classList.add("sent");
  $("#wishTitle").textContent = "Your wish is on its way ✨";
  $("#wishSub").textContent = "Somewhere, a tiny star just said yes.";
  this.textContent = "Continue 💫";
  burst(160);
});

$("#replay").addEventListener("click", () => location.reload());

/* ---------- confetti ---------- */
const cv = $("#confetti"), ctx = cv.getContext("2d");
let parts = [], raf = 0;

function resize() {
  const d = devicePixelRatio || 1;
  cv.width = innerWidth * d;
  cv.height = innerHeight * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
addEventListener("resize", resize);
resize();

const colors = ["#ff7aa2", "#ffd36b", "#b9a6e8", "#7fd6c2", "#ff9f68", "#fff"];

function burst(n) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  for (let i = 0; i < n; i++) {
    parts.push({
      x: innerWidth / 2 + (Math.random() - .5) * 120,
      y: innerHeight * .45,
      vx: (Math.random() - .5) * 14,
      vy: -Math.random() * 14 - 3,
      s: 5 + Math.random() * 6,
      r: Math.random() * 6,
      vr: (Math.random() - .5) * .4,
      c: colors[i % colors.length],
      life: 0
    });
  }
  if (!raf) raf = requestAnimationFrame(tick);
}

function tick() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.y < innerHeight + 20 && p.life < 260);
  for (const p of parts) {
    p.vy += .32;
    p.vx *= .99;
    p.x += p.vx;
    p.y += p.vy;
    p.r += p.vr;
    p.life++;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.r);
    ctx.fillStyle = p.c;
    ctx.globalAlpha = Math.min(1, (260 - p.life) / 60);
    ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
    ctx.restore();
  }
  raf = parts.length ? requestAnimationFrame(tick) : 0;
}

/* ---------- optional music ---------- */
let audio;
let currentTrack = "";

function playTrack(src) {
  if (!src) return;
  const btn = $("#music");
  btn.hidden = false;

  if (!audio) {
    audio = new Audio(src);
    audio.loop = true;
    audio.volume = .5;
    currentTrack = src;
    btn.onclick = () => {
      audio.paused ? audio.play().catch(() => {}) : audio.pause();
      btn.style.opacity = audio.paused ? .5 : 1;
    };
  } else if (currentTrack !== src) {
    audio.pause();
    audio.src = src;
    audio.load();
    currentTrack = src;
  }

  audio.play().catch(() => {});
  btn.style.opacity = 1;
}

function startMusic() {
  const initialTrack = sets[activeSet]?.track || CONFIG.music;
  playTrack(initialTrack);
}
