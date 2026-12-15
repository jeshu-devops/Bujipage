/* Royal touches: gold dust and pointer sparkles. Safe to load on any page. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    document.body.classList.add("royal-ready");
    if (reduceMotion) return;

    var canvas = document.createElement("canvas");
    canvas.id = "royal-sparkles";
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var parts = [];
    var COLORS = ["#fff3c4", "#f5c451", "#ffd95a", "#ffffff"];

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
        r: ambient ? 0.8 + Math.random() * 1.6 : 1 + Math.random() * 2,
        life: 0,
        max: ambient ? 900 + Math.random() * 600 : 60 + Math.random() * 40,
        tw: Math.random() * Math.PI * 2,
        c: COLORS[(Math.random() * COLORS.length) | 0]
      });
    }

    // Ambient gold dust rising from the bottom
    var ambientCount = window.innerWidth < 600 ? 18 : 30;
    for (var i = 0; i < ambientCount; i++) {
      spawn(Math.random() * window.innerWidth, 0, true);
      parts[parts.length - 1].y = Math.random() * window.innerHeight;
    }

    // Sparkle trail that follows the pointer or finger (throttled)
    var last = 0;
    function trail(x, y) {
      var now = performance.now();
      if (now - last < 45) return;
      last = now;
      for (var k = 0; k < 2; k++) spawn(x, y, false);
    }
    window.addEventListener("pointermove", function (e) { trail(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener("pointerdown", function (e) {
      for (var k = 0; k < 14; k++) spawn(e.clientX, e.clientY, false);
    }, { passive: true });

    function frame() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.life++;
        p.x += p.vx + Math.sin((p.life + p.tw) / 30) * 0.3;
        p.y += p.vy;
        if (p.life > p.max || p.y < -20) {
          if (p.max > 200) { // ambient: recycle at the bottom
            p.y = window.innerHeight + 10;
            p.x = Math.random() * window.innerWidth;
            p.life = 0;
          } else {
            parts.splice(i, 1);
            continue;
          }
        }
        var fade = Math.min(1, p.life / 15, (p.max - p.life) / 30);
        var twinkle = 0.6 + 0.4 * Math.sin(p.life / 8 + p.tw);
        ctx.globalAlpha = Math.max(0, fade * twinkle) * 0.9;
        ctx.fillStyle = p.c;
        ctx.shadowColor = "rgba(245, 196, 81, 0.9)";
        ctx.shadowBlur = p.max > 200 ? 4 : 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      if (parts.length > 400) parts.splice(0, parts.length - 400);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
})();
