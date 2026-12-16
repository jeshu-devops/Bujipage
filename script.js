/* Royal touches: gold dust, sparkles, fireworks, ornate frames, bokeh and share.
   Safe to load on any page: every step checks that its element exists. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var COLORS = ["#fff4c9", "#e9b949", "#c4b5fd", "#ffffff"];

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  /* ---------- 1. Ornate gold frames around photos ---------- */
  function framePhotos() {
    document.querySelectorAll('img[src*="photo"]').forEach(function (img) {
      if (img.parentElement && img.parentElement.classList.contains("royal-frame")) return;
      var wrap = document.createElement("span");
      wrap.className = "royal-frame";
      img.parentNode.insertBefore(wrap, img);
      wrap.appendChild(img);
    });
  }

  // 3D tilt on hover, using event delegation so re-rendered photos still work
  document.addEventListener("pointermove", function (e) {
    if (reduceMotion || !e.target.closest) return;
    var f = e.target.closest(".royal-frame");
    if (!f) return;
    var r = f.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    f.style.transform = "perspective(700px) rotateY(" + (x * 12).toFixed(2) + "deg) rotateX(" + (-y * 12).toFixed(2) + "deg)";
  }, { passive: true });
  document.addEventListener("pointerout", function (e) {
    if (e.target.classList && e.target.classList.contains("royal-frame")) e.target.style.transform = "";
  }, { passive: true });

  /* ---------- 2. Share button ---------- */
  function addShare() {
    var btn = document.createElement("button");
    btn.id = "royal-share";
    btn.type = "button";
    btn.setAttribute("aria-label", "Share this page");
    btn.textContent = "👑 Share";
    btn.addEventListener("click", async function () {
      var data = { title: document.title, text: "A royal surprise for you 👑", url: location.href };
      try {
        if (navigator.share) { await navigator.share(data); return; }
        await navigator.clipboard.writeText(location.href);
        btn.textContent = "Link copied ✨";
        setTimeout(function () { btn.textContent = "👑 Share"; }, 1600);
      } catch (err) { /* user cancelled or clipboard blocked: do nothing */ }
    });
    document.body.appendChild(btn);
  }

  /* ---------- 3. Bokeh orbs ---------- */
  function addBokeh() {
    if (reduceMotion) return;
    for (var i = 0; i < 6; i++) {
      var o = document.createElement("span");
      o.className = "royal-bokeh";
      var s = 80 + Math.random() * 140;
      o.style.width = s + "px";
      o.style.height = s + "px";
      o.style.left = Math.random() * 100 + "vw";
      o.style.top = Math.random() * 100 + "vh";
      o.style.animationDelay = -Math.random() * 14 + "s";
      document.body.appendChild(o);
    }
  }

  /* ---------- 5. Floating cute emojis ---------- */
  var EMOJIS = ["🧸", "🐱", "🐰", "🌸", "💖", "🎀", "🐾", "✨", "🍰", "🎈", "💕", "🌷"];

  function addCuteFriends() {
    // Floating emojis drifting up in the background
    var count = window.innerWidth < 600 ? 8 : 14;
    for (var i = 0; i < count; i++) {
      var e = document.createElement("span");
      e.className = "royal-emoji";
      e.textContent = EMOJIS[i % EMOJIS.length];
      e.style.left = (Math.random() * 96) + "vw";
      e.style.animationDuration = (12 + Math.random() * 10) + "s";
      e.style.animationDelay = (-Math.random() * 20) + "s";
      e.style.fontSize = (1 + Math.random() * 0.9) + "rem";
      document.body.appendChild(e);
    }
  }

  /* ---------- 6. Cover letter styling and teddy bears inside it ---------- */
  // Original teddy drawings (not copied from any other site)
  var PARTY_BEAR =
    '<svg viewBox="0 0 90 90" aria-hidden="true">' +
    '<polygon points="45,2 33,26 57,26" fill="#ff8fab" stroke="#5a3a2a" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect x="36" y="14" width="18" height="5" fill="#f5c451"/>' +
    '<circle cx="45" cy="2" r="4" fill="#f5c451" stroke="#5a3a2a" stroke-width="1.5"/>' +
    '<circle cx="22" cy="36" r="9" fill="#c98b55" stroke="#5a3a2a" stroke-width="2.2"/>' +
    '<circle cx="68" cy="36" r="9" fill="#c98b55" stroke="#5a3a2a" stroke-width="2.2"/>' +
    '<circle cx="45" cy="46" r="23" fill="#c98b55" stroke="#5a3a2a" stroke-width="2.4"/>' +
    '<ellipse cx="45" cy="53" rx="11" ry="8" fill="#f3d3ad"/>' +
    '<circle cx="37" cy="43" r="2.6" fill="#3d2c2e"/><circle cx="53" cy="43" r="2.6" fill="#3d2c2e"/>' +
    '<ellipse cx="45" cy="50" rx="3" ry="2" fill="#3d2c2e"/>' +
    '<path d="M42 55 Q45 58 48 55" stroke="#3d2c2e" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="32" cy="52" rx="3.5" ry="2" fill="#ff8fab" opacity=".7"/>' +
    '<ellipse cx="58" cy="52" rx="3.5" ry="2" fill="#ff8fab" opacity=".7"/>' +
    '<ellipse cx="45" cy="78" rx="17" ry="10" fill="#c98b55" stroke="#5a3a2a" stroke-width="2.2"/>' +
    '<ellipse cx="45" cy="80" rx="8" ry="5" fill="#f3d3ad"/>' +
    '</svg>';

  var SLEEPY_BEAR =
    '<svg viewBox="0 0 90 90" aria-hidden="true">' +
    '<circle cx="24" cy="24" r="8" fill="#e9a77a" stroke="#5a3a2a" stroke-width="2"/>' +
    '<circle cx="64" cy="24" r="8" fill="#e9a77a" stroke="#5a3a2a" stroke-width="2"/>' +
    '<circle cx="44" cy="40" r="21" fill="#e9a77a" stroke="#5a3a2a" stroke-width="2.2"/>' +
    '<path d="M34 40 Q37 44 40 40" stroke="#3d2c2e" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<path d="M48 40 Q51 44 54 40" stroke="#3d2c2e" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="44" cy="48" rx="3" ry="2" fill="#3d2c2e"/>' +
    '<path d="M41 52 Q44 54 47 52" stroke="#3d2c2e" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="44" cy="74" rx="19" ry="13" fill="#e9a77a" stroke="#5a3a2a" stroke-width="2.2"/>' +
    '<ellipse cx="30" cy="80" rx="6" ry="4" fill="#e9a77a" stroke="#5a3a2a" stroke-width="1.8"/>' +
    '<ellipse cx="58" cy="80" rx="6" ry="4" fill="#e9a77a" stroke="#5a3a2a" stroke-width="1.8"/>' +
    '<text x="72" y="18" font-size="13" fill="#7c5dfa" font-family="serif" font-weight="700">z</text>' +
    '<text x="80" y="8" font-size="9" fill="#7c5dfa" font-family="serif" font-weight="700">z</text>' +
    '</svg>';

  function addLetterTouches() {
    var paper = document.querySelector("#letter-content > div:first-child");
    if (!paper || paper.classList.contains("royal-paper")) return;
    paper.classList.add("royal-paper");

    var bear = document.createElement("div");
    bear.className = "royal-bear";
    bear.setAttribute("aria-hidden", "true");
    bear.innerHTML = PARTY_BEAR;
    bear.addEventListener("click", function (e) {
      bear.classList.remove("wiggle");
      void bear.offsetWidth;
      bear.classList.add("wiggle");
      if (window.royalFirework) window.royalFirework(e.clientX, e.clientY, 12);
    });
    paper.insertBefore(bear, paper.firstChild);

    var sleepy = document.createElement("div");
    sleepy.className = "royal-bear sleepy";
    sleepy.setAttribute("aria-hidden", "true");
    sleepy.innerHTML = SLEEPY_BEAR;
    var sign = document.getElementById("letter-signoff");
    if (sign && sign.parentNode === paper) paper.insertBefore(sleepy, sign);
  }

  /* ---------- 7. Cute trio: sitting cat and hugging teddy (in the page flow) ---------- */
  var CAT_SITTING =
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<path d="M70 86 Q92 84 88 62" stroke="#4a3d66" stroke-width="8" fill="none" stroke-linecap="round"/>' +
    '<path d="M70 86 Q92 84 88 62" stroke="#e4dcff" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="72" rx="24" ry="22" fill="#e4dcff" stroke="#4a3d66" stroke-width="2.2"/>' +
    '<ellipse cx="50" cy="76" rx="13" ry="12" fill="#f4efff"/>' +
    '<polygon points="31,32 32,10 46,24" fill="#e4dcff" stroke="#4a3d66" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<polygon points="69,32 68,10 54,24" fill="#e4dcff" stroke="#4a3d66" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<polygon points="35,28 35,17 42,25" fill="#ffb3c6"/>' +
    '<polygon points="65,28 65,17 58,25" fill="#ffb3c6"/>' +
    '<circle cx="50" cy="42" r="21" fill="#e4dcff" stroke="#4a3d66" stroke-width="2.2"/>' +
    '<ellipse cx="42" cy="42" rx="2.8" ry="3.4" fill="#3d2c2e"/>' +
    '<ellipse cx="58" cy="42" rx="2.8" ry="3.4" fill="#3d2c2e"/>' +
    '<circle cx="43" cy="41" r="1" fill="#fff"/><circle cx="59" cy="41" r="1" fill="#fff"/>' +
    '<ellipse cx="35" cy="49" rx="4" ry="2.2" fill="#ff9ebb" opacity=".8"/>' +
    '<ellipse cx="65" cy="49" rx="4" ry="2.2" fill="#ff9ebb" opacity=".8"/>' +
    '<polygon points="48,48 52,48 50,51" fill="#ff8fab"/>' +
    '<path d="M46 53 Q50 57 54 53" stroke="#4a3d66" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M30 46 L20 44 M30 50 L20 52 M70 46 L80 44 M70 50 L80 52" stroke="#4a3d66" stroke-width="1.2" stroke-linecap="round"/>' +
    '<ellipse cx="41" cy="92" rx="7" ry="4.5" fill="#e4dcff" stroke="#4a3d66" stroke-width="1.8"/>' +
    '<ellipse cx="59" cy="92" rx="7" ry="4.5" fill="#e4dcff" stroke="#4a3d66" stroke-width="1.8"/>' +
    '</svg>';

  var TEDDY_HUG =
    '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<circle cx="28" cy="26" r="9" fill="#c98b55" stroke="#5a3a2a" stroke-width="2.4"/>' +
    '<circle cx="72" cy="26" r="9" fill="#c98b55" stroke="#5a3a2a" stroke-width="2.4"/>' +
    '<circle cx="28" cy="26" r="4" fill="#f3d3ad"/><circle cx="72" cy="26" r="4" fill="#f3d3ad"/>' +
    '<ellipse cx="50" cy="82" rx="21" ry="16" fill="#c98b55" stroke="#5a3a2a" stroke-width="2.4"/>' +
    '<ellipse cx="50" cy="85" rx="11" ry="9" fill="#f3d3ad"/>' +
    '<circle cx="50" cy="42" r="25" fill="#c98b55" stroke="#5a3a2a" stroke-width="2.4"/>' +
    '<ellipse cx="50" cy="50" rx="11" ry="8" fill="#f3d3ad"/>' +
    '<circle cx="41" cy="38" r="2.9" fill="#3d2c2e"/><circle cx="59" cy="38" r="2.9" fill="#3d2c2e"/>' +
    '<circle cx="42" cy="37" r="1" fill="#fff"/><circle cx="60" cy="37" r="1" fill="#fff"/>' +
    '<ellipse cx="50" cy="46" rx="3.4" ry="2.3" fill="#3d2c2e"/>' +
    '<path d="M46 52 Q50 56 54 52" stroke="#3d2c2e" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="33" cy="48" rx="4" ry="2.2" fill="#ff8fab" opacity=".7"/>' +
    '<ellipse cx="67" cy="48" rx="4" ry="2.2" fill="#ff8fab" opacity=".7"/>' +
    '<ellipse cx="33" cy="72" rx="7" ry="5" fill="#c98b55" stroke="#5a3a2a" stroke-width="2"/>' +
    '<ellipse cx="67" cy="72" rx="7" ry="5" fill="#c98b55" stroke="#5a3a2a" stroke-width="2"/>' +
    '<path d="M50 80 C40 72 40 63 46 63 C48 63 50 65 50 67 C50 65 52 63 54 63 C60 63 60 72 50 80Z" fill="#ff4f7a" stroke="#a3123e" stroke-width="1.2"/>' +
    '</svg>';

  function addCuteTrio() {
    var stage = document.getElementById("stage-16");
    if (!stage || stage.querySelector(".royal-trio")) return;
    var row = document.createElement("div");
    row.className = "royal-trio";
    row.setAttribute("aria-hidden", "true");
    row.innerHTML = CAT_SITTING + TEDDY_HUG;
    stage.insertBefore(row, stage.firstChild);
  }

  /* ---------- 8. Picture friends: PNG teddy and bunny cut-outs from /images ---------- */
  function picImg(file, cls, alt) {
    var im = document.createElement("img");
    im.src = file; // pictures sit next to index.html in the repo
    im.alt = alt;
    im.className = "royal-pic " + (cls || "");
    im.decoding = "async";
    // If the image file is missing on the site, show a cute emoji instead of a broken icon
    im.onerror = function () {
      var fb = document.createElement("span");
      fb.className = "royal-pic-fallback " + (cls || "");
      fb.setAttribute("role", "img");
      fb.setAttribute("aria-label", alt);
      fb.textContent = file.indexOf("bunny") === 0 ? "🐰" : file.indexOf("tiara") === 0 ? "👑" : "🧸";
      if (im.parentNode) im.parentNode.replaceChild(fb, im);
    };
    return im;
  }

  function addPictureFriends() {
    // First screen: bunny on the moon and teddy with balloons, above the button
    var s1 = document.getElementById("stage-1");
    if (s1 && !s1.querySelector(".royal-pic-row")) {
      var row1 = document.createElement("div");
      row1.className = "royal-pic-row";
      row1.appendChild(picImg("bunny-moon.png", "small", "Bunny sitting on a moon"));
      row1.appendChild(picImg("teddy-gift.png", "delay", "Teddy bear holding a gift and balloons"));
      var btn = s1.querySelector("button");
      if (btn && btn.parentNode) btn.parentNode.insertBefore(row1, btn); else s1.appendChild(row1);
    }

    // Letter: cake teddy at the foot of the paper
    var paper = document.querySelector("#letter-content > div:first-child");
    if (paper && !paper.querySelector(".royal-pic-row")) {
      var row2 = document.createElement("div");
      row2.className = "royal-pic-row";
      row2.appendChild(picImg("teddy-cake.png", "", "Teddy bear holding a birthday cake"));
      paper.appendChild(row2);
    }

    // Final screen: add the cake teddy to the cat and teddy row
    var trio = document.querySelector("#stage-16 .royal-trio");
    if (trio && !trio.querySelector("img.royal-pic")) {
      trio.appendChild(picImg("teddy-cake.png", "small delay", "Teddy bear holding a birthday cake"));
    }
  }

  ready(function () {
    document.body.classList.add("royal-ready");
    framePhotos();
    addShare();
    addBokeh();
    addCuteFriends();
    addLetterTouches();
    addCuteTrio();
    addPictureFriends();
    if (reduceMotion) return;
    startCanvas();
  });

  /* ---------- 4. Canvas: dust, trail, fireworks ---------- */
  function startCanvas() {
    var canvas = document.createElement("canvas");
    canvas.id = "royal-sparkles";
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var parts = [];

    function resize() {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function spawn(x, y, ambient) {
      parts.push({
        x: x + (Math.random() - 0.5) * (ambient ? window.innerWidth : 10),
        y: ambient ? window.innerHeight + 10 : y,
        vx: (Math.random() - 0.5) * (ambient ? 0.5 : 1.6),
        vy: ambient ? -(0.4 + Math.random() * 0.7) : -(0.3 + Math.random() * 1.1),
        g: 0,
        r: ambient ? 0.8 + Math.random() * 1.6 : 1 + Math.random() * 2,
        life: 0,
        max: ambient ? 900 + Math.random() * 600 : 60 + Math.random() * 40,
        tw: Math.random() * Math.PI * 2,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        ambient: ambient
      });
    }

    // Ambient gold dust
    var ambientCount = window.innerWidth < 600 ? 18 : 30;
    for (var i = 0; i < ambientCount; i++) {
      spawn(Math.random() * window.innerWidth, 0, true);
      parts[parts.length - 1].y = Math.random() * window.innerHeight;
    }

    // Fireworks: radial burst with gravity
    function firework(x, y, n) {
      var colorPick = COLORS[(Math.random() * COLORS.length) | 0];
      for (var k = 0; k < n; k++) {
        var a = (Math.PI * 2 * k) / n + Math.random() * 0.3;
        var sp = 2 + Math.random() * 3.2;
        parts.push({
          x: x, y: y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          g: 0.06, r: 1.6 + Math.random() * 1.4,
          life: 0, max: 60 + Math.random() * 30,
          tw: Math.random() * 6, c: Math.random() < 0.7 ? colorPick : COLORS[k % COLORS.length],
          ambient: false
        });
      }
    }
    window.royalFirework = firework;

    // Sparkle trail (throttled)
    var last = 0;
    window.addEventListener("pointermove", function (e) {
      var now = performance.now();
      if (now - last < 45) return;
      last = now;
      spawn(e.clientX, e.clientY, false);
      spawn(e.clientX, e.clientY, false);
    }, { passive: true });

    // Tap: small sparkle burst plus a firework on buttons
    window.addEventListener("pointerdown", function (e) {
      var onButton = e.target.closest && e.target.closest("button, a.btn, [onclick]");
      if (onButton) firework(e.clientX, e.clientY, 22);
      else for (var k = 0; k < 10; k++) spawn(e.clientX, e.clientY, false);
    }, { passive: true });

    function frame() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.life++;
        p.vy += p.g;
        p.x += p.vx + Math.sin((p.life + p.tw) / 30) * (p.ambient ? 0.3 : 0);
        p.y += p.vy;
        if (p.life > p.max || p.y < -20) {
          if (p.ambient) {
            p.y = window.innerHeight + 10;
            p.x = Math.random() * window.innerWidth;
            p.life = 0;
          } else {
            parts.splice(i, 1);
            continue;
          }
        }
        var fade = Math.min(1, p.life / 12, (p.max - p.life) / 25);
        var twinkle = 0.6 + 0.4 * Math.sin(p.life / 8 + p.tw);
        ctx.globalAlpha = Math.max(0, fade * twinkle) * 0.9;
        ctx.fillStyle = p.c;
        ctx.shadowColor = "rgba(233, 185, 73, 0.9)";
        ctx.shadowBlur = p.ambient ? 4 : 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      if (parts.length > 500) parts.splice(0, parts.length - 500);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
