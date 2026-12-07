const RELEASES = 'https://github.com/ahmedmohamed17092011-dot/Apps/releases/download/v1.0.0/';

function download(fileName) {
  const url = fileName.endsWith('.zip') ? RELEASES + fileName : fileName;
  const a = document.createElement('a');
  a.href = encodeURI(url);
  a.setAttribute('download', fileName);
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

document.querySelectorAll('.dl').forEach((btn) => {
  const main = btn.querySelector('.dl-main');
  const original = main.textContent;

  btn.addEventListener('click', () => {
    btn.disabled = true;
    main.textContent = 'جارٍ بدء التحميل';
    setTimeout(() => {
      download(btn.dataset.file);
      btn.classList.add('done');
      main.textContent = 'تم بدء التحميل';
      setTimeout(() => {
        btn.classList.remove('done');
        main.textContent = original;
        btn.disabled = false;
      }, 3000);
    }, 800);
  });
});

/* Reveal on scroll */
(() => {
  const items = document.querySelectorAll('.hero-text, .section-head, .app, .foot-card');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 3) * 80 + 'ms';
    io.observe(el);
  });
})();

/* Floating particles with soft connecting lines */
(() => {
  const cv = document.getElementById('particles');
  if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = cv.getContext('2d');
  let w, h, dpr, pts;
  const COLORS = ['167,139,250', '56,189,248', '244,114,182'];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, (w * h) / 22000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
      r: Math.random() * 1.8 + .8,
      c: COLORS[Math.floor(Math.random() * COLORS.length)]
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = 'rgba(' + p.c + ',.7)';
      ctx.fill();
      for (let k = i + 1; k < pts.length; k++) {
        const q = pts[k], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 14000) {
          ctx.strokeStyle = 'rgba(167,139,250,' + (0.16 * (1 - d / 14000)) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(frame);
  }

  let raf;
  resize(); frame();
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf); else frame();
  });
})();

/* Card spotlight follows the cursor */
document.querySelectorAll('.app').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

/* Footer year */
const yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();
