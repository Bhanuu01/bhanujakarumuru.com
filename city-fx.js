// City page atmosphere: font variant switch, paper grain, soft vignette and an occasional pigeon flock.
// Runs before the 3D module; pure DOM, no WebGL.
(function () {
  // ?font=a|b|c picks the headline font (default: the chosen one, see DEFAULT_FONT)
  const DEFAULT_FONT = 'c';
  const f = (new URLSearchParams(location.search).get('font') || DEFAULT_FONT).toLowerCase();
  document.documentElement.classList.add('font-' + (['a', 'b', 'c'].includes(f) ? f : DEFAULT_FONT));
  document.fonts?.ready.then(() => window.__city?.redrawText?.());
  addEventListener('load', () => setTimeout(() => window.__city?.redrawText?.(), 300));

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mk = (cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
  const start = () => {
    const ui = document.querySelector('.ui');
    const fx = mk('fx');
    document.body.insertBefore(fx, ui);
    document.body.insertBefore(mk('vignette'), ui);
    document.body.appendChild(mk('grain'));
    if (reduce || !window.gsap) return;

    // a small flock of pigeons crossing the upper sky now and then
    const bird = (x, y, s, d) => `<g style="animation-delay:${d}s"><path transform="translate(${x} ${y}) scale(${s})" d="M-7 0 q3.5 -4 7 0 q3.5 -4 7 0"/></g>`;
    const flock = mk('birds');
    flock.innerHTML = `<svg viewBox="0 0 150 60" width="150" height="60">${
      [[20, 30, 1, 0], [42, 20, 0.85, 0.12], [58, 36, 0.9, 0.25], [80, 14, 0.75, 0.05], [96, 30, 0.8, 0.31], [118, 22, 0.7, 0.18], [70, 46, 0.65, 0.4]]
        .map(a => bird(...a)).join('')}</svg>`;
    fx.appendChild(flock);
    const fly = () => {
      const W = innerWidth, H = innerHeight, ltr = Math.random() < 0.5;
      const y0 = H * (0.08 + Math.random() * 0.18), y1 = y0 + H * (Math.random() * 0.1 - 0.05);
      const s = innerWidth < 900 ? 0.7 : 0.9 + Math.random() * 0.4;
      gsap.timeline({ onComplete: () => gsap.delayedCall(18 + Math.random() * 16, fly) })
        .set(flock, { x: ltr ? -170 : W + 20, y: y0, scaleX: ltr ? s : -s, scaleY: s, opacity: 0 })
        .to(flock, { opacity: 0.55, duration: 1.2 }, 0)
        .to(flock, { x: ltr ? W + 20 : -170, duration: 15 + Math.random() * 6, ease: 'none' }, 0)
        .to(flock, { y: y1, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0)
        .to(flock, { opacity: 0, duration: 1.2 }, '-=1.4');
    };
    gsap.delayedCall(7, fly);
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();
