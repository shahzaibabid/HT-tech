const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'bar' }));
addEventListener('scroll', () => bar.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`, { passive: true });

document.querySelectorAll('.tile').forEach(t => t.addEventListener('pointermove', e => {
  const r = t.getBoundingClientRect();
  t.style.setProperty('--x', e.clientX - r.left + 'px');
  t.style.setProperty('--y', e.clientY - r.top + 'px');
}));

if (!still) document.querySelectorAll('.magnet').forEach(b => {
  b.addEventListener('pointermove', e => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
  });
  b.addEventListener('pointerleave', () => b.style.transform = '');
});

// Particle network in the hero
const c = document.getElementById('net');
if (c) {
  const g = c.getContext('2d'), m = { x: -999, y: -999 };
  let w, h, dots, seen = true;
  const size = () => {
    w = c.width = c.offsetWidth; h = c.height = c.offsetHeight;
    dots = Array.from({ length: Math.min(90, w / 14 | 0) }, () => ({ x: Math.random() * w, y: Math.random() * h, a: Math.random() - .5, b: Math.random() - .5 }));
  };
  const line = (p, q, max) => {
    const d = Math.hypot(p.x - q.x, p.y - q.y);
    if (d > max) return;
    g.strokeStyle = `rgba(40,184,255,${1 - d / max})`;
    g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
  };
  const draw = () => {
    if (seen) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#28B8FF';
      dots.forEach((p, i) => {
        if (!still) { p.x = (p.x + p.a * .5 + w) % w; p.y = (p.y + p.b * .5 + h) % h; }
        g.fillRect(p.x, p.y, 2, 2);
        for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 110);
        line(p, m, 180);
      });
    }
    if (!still) requestAnimationFrame(draw);
  };
  c.parentElement.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
  new IntersectionObserver(([e]) => seen = e.isIntersecting).observe(c);
  addEventListener('resize', () => { size(); if (still) draw(); });
  size(); draw();
}
