// Shared slide-out "sheet" that renders any portfolio section from window.PORTFOLIO.
// Needs GSAP loaded first. Theme it with CSS variables on :root:
//   --sh-bg --sh-fg --sh-muted --sh-line --sh-accent --sh-chip --sh-card
//   optional: --sh-radius --sh-border --sh-shadow --sh-display --sh-body --sh-btn-shadow
(function () {
  const D = window.PORTFOLIO;
  const css = `
  .sheet{position:fixed;top:16px;bottom:16px;width:min(460px,calc(100vw - 32px));z-index:20;background:var(--sh-bg);color:var(--sh-fg);
    border:var(--sh-border,1px solid var(--sh-line));border-radius:var(--sh-radius,22px);display:flex;flex-direction:column;overflow:hidden;visibility:hidden;
    box-shadow:var(--sh-shadow,0 30px 80px rgba(8,6,30,.35));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-family:var(--sh-body,'JetBrains Mono',monospace)}
  .sheet.right{right:16px}.sheet.left{left:16px}
  .sheet header{padding:20px 22px 14px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid var(--sh-line)}
  .sheet header .tag{font-size:11px;color:var(--sh-accent);letter-spacing:.08em}
  .sheet header h2{font-family:var(--sh-display,'Anton',sans-serif);font-weight:var(--sh-display-w,400);font-size:var(--sh-display-size,34px);line-height:1;text-transform:var(--sh-display-case,uppercase);margin-top:6px;letter-spacing:-.01em}
  .sheet .x{all:unset;cursor:pointer;width:34px;height:34px;border-radius:var(--sh-btn-radius,50%);border:var(--sh-btn-border,1px solid var(--sh-line));box-shadow:var(--sh-btn-shadow,none);display:grid;place-items:center;font-size:14px;flex:none;transition:background .2s,transform .3s}
  .sheet .x:hover{background:var(--sh-accent);color:#0E0D24;transform:rotate(90deg)}
  .sheet nav{display:flex;gap:6px;padding:10px 22px;border-bottom:1px solid var(--sh-line);overflow-x:auto;scrollbar-width:none}
  .sheet nav button{all:unset;cursor:pointer;font-size:11px;padding:6px 10px;border-radius:var(--sh-btn-radius,20px);border:var(--sh-btn-border,1px solid var(--sh-line));box-shadow:var(--sh-btn-shadow,none);white-space:nowrap;transition:background .2s,color .2s,transform .15s,box-shadow .15s}
  .sheet nav{padding-bottom:13px}
  .sheet nav button:active,.sheet .btn:active{transform:translate(2px,2px);box-shadow:none}
  .sheet nav button.on,.sheet nav button:hover{background:var(--sh-fg);color:var(--sh-bg)}
  .sheet .body{flex:1;overflow-y:auto;padding:18px 22px 26px;font-size:12.5px;line-height:1.65;overscroll-behavior:contain}
  .sheet .body::-webkit-scrollbar{width:6px}.sheet .body::-webkit-scrollbar-thumb{background:var(--sh-line);border-radius:6px}
  .sheet .muted{color:var(--sh-muted)}
  .sheet .item{padding:14px;border:1px solid var(--sh-line);border-radius:var(--sh-item-radius,14px);margin-bottom:12px;background:var(--sh-card);cursor:default}
  .sheet .item.click{cursor:pointer;transition:transform .25s,border-color .25s}
  .sheet .item.click:hover{transform:translateX(4px);border-color:var(--sh-accent)}
  .sheet .item h3{font-family:var(--sh-h3,'Inter Tight','Space Grotesk',sans-serif);font-size:16px;font-weight:700;letter-spacing:-.01em}
  .sheet .row{display:flex;justify-content:space-between;gap:10px;align-items:baseline}
  .sheet .chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
  .sheet .chip{font-size:10.5px;padding:3px 8px;border-radius:20px;background:var(--sh-chip);color:var(--sh-fg)}
  .sheet .metrics{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:12px 0}
  .sheet .metric{border:1px solid var(--sh-line);border-radius:var(--sh-item-radius,12px);padding:10px}
  .sheet .metric b{display:block;font-family:var(--sh-display,'Anton',sans-serif);font-weight:var(--sh-display-w,400);font-size:22px;color:var(--sh-accent);line-height:1.1}
  .sheet .metric span{font-size:10.5px;color:var(--sh-muted)}
  .sheet ul{padding-left:16px;margin-top:8px}.sheet li{margin-bottom:7px}
  .sheet .dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px}
  .sheet .btn{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:var(--sh-btn-radius,12px);border:var(--sh-btn-border,1px solid var(--sh-line));box-shadow:var(--sh-btn-shadow,none);margin:0 8px 8px 0;transition:background .2s,color .2s}
  .sheet .btn:hover{background:var(--sh-accent);color:#0E0D24;border-color:var(--sh-accent)}
  .sheet .big{font-family:var(--sh-display,'Anton',sans-serif);font-weight:var(--sh-display-w,400);font-size:26px;text-transform:var(--sh-display-case,uppercase);line-height:1.1}
  .sheet .back{all:unset;cursor:pointer;font-size:11px;color:var(--sh-accent);margin-bottom:10px;display:inline-block}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const el = document.createElement('aside');
  el.className = 'sheet right';
  el.innerHTML = `<header><div><div class="tag"></div><h2></h2></div><button class="x" aria-label="Close">✕</button></header><nav></nav><div class="body"></div>`;
  document.body.appendChild(el);
  const $tag = el.querySelector('.tag'), $h = el.querySelector('h2'), $nav = el.querySelector('nav'), $body = el.querySelector('.body');
  const NAV = [['experience', 'Experience'], ['projects', 'Projects'], ['skills', 'Skills'], ['research', 'Research'], ['about', 'About'], ['contact', 'Contact']];
  $nav.innerHTML = NAV.map(([k, l]) => `<button data-k="${k}">${l}</button>`).join('');

  const chips = a => `<div class="chips">${a.map(s => `<span class="chip">${s}</span>`).join('')}</div>`;
  const metrics = m => `<div class="metrics">${m.map(([v, l]) => `<div class="metric"><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
  const reads = r => r?.length ? `<div class="reads"><div class="muted">Read more</div>${r.map(([l, h]) => `<a class="btn" href="${h}" target="_blank" rel="noopener">${l} ↗</a>`).join('')}</div>` : '';
  const kindLabel = { gpu: 'GPU / kernels', backend: 'distributed systems', ml: 'ML / MLOps', research: 'research' };

  const R = {
    projects: () => ({ tag: `// ${D.projects.length} projects`, h: 'Things I built', html:
      D.projects.map((p, i) => `<div class="item click" data-p="${p.id}"><div class="row"><h3>${String(i + 1).padStart(2, '0')} · ${p.name}</h3><span class="muted" style="font-size:10.5px"><span class="dot" style="background:${p.color}"></span>${kindLabel[p.kind]}</span></div>
        <div class="muted" style="margin-top:4px">${p.tagline}</div><div class="row" style="margin-top:8px"><span style="color:var(--sh-accent)">${p.metrics[0][0]} <span class="muted">${p.metrics[0][1]}</span></span><span class="muted">${p.link ? 'code ✓ · ' : ''}${p.reads ? 'case study ✓ · ' : ''}open →</span></div></div>`).join('') +
      (D.writing ? `<p class="muted" style="margin-top:6px">More projects (StyleSync, hackathons, VQA) and longer write-ups: <a href="${D.writing.projects}" target="_blank" rel="noopener">projects ↗</a> · <a href="${D.writing.blog}" target="_blank" rel="noopener">writing ↗</a></p>` : '') }),
    project: id => { const p = D.projects.find(x => x.id === id); return { tag: `// project · ${kindLabel[p.kind]}`, h: p.name, html:
      `<button class="back" data-k="projects">← all projects</button><div class="muted">${p.tagline}</div>${metrics(p.metrics)}${chips(p.stack)}<ul>${p.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
      ${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">View the code on GitHub ↗</a>` : ''}${reads(p.reads)}` }; },
    experience: () => ({ tag: '// work', h: 'Experience', html: D.experience.map(e => `<div class="item"><div class="row"><h3>${e.org}</h3><span class="muted">${e.when}</span></div>
      <div>${e.title}</div><div class="muted">${e.team} · ${e.where}</div>${metrics(e.metrics)}<ul>${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>${chips(e.stack)}${reads(e.reads)}</div>`).join('') }),
    research: () => ({ tag: '// research & teaching', h: 'Research', html: D.research.map(r => `<div class="item"><div class="row"><h3>${r.org}</h3></div><div>${r.title}</div><div class="muted">${r.when} · ${r.where}</div><ul>${r.bullets.map(b => `<li>${b}</li>`).join('')}</ul></div>`).join('') +
      `<div class="item"><div class="row"><h3>${D.teaching.title}</h3></div><div class="muted">${D.teaching.when}</div><ul>${D.teaching.courses.map(c => `<li>${c}</li>`).join('')}</ul></div>` +
      `<div class="item"><h3>Publications</h3><ul>${D.publications.map(p => `<li><b>${p.title}</b><br><span class="muted">${p.venue} · ${p.year}</span></li>`).join('')}</ul>${D.publicationsCode ? `<a class="btn" href="${D.publicationsCode}" target="_blank" rel="noopener">Code for the dysarthria work ↗</a>` : ''}${reads(D.publicationsReads)}</div>` }),
    skills: () => ({ tag: '// toolbox', h: 'Skills', html: D.skills.map(s => `<div class="item"><h3>${s.g}</h3>${chips(s.items)}</div>`).join('') }),
    about: () => ({ tag: '// whoami', h: D.name, html: `<p class="big" style="margin-bottom:10px">${D.role}</p><p>${D.intro}</p>${metrics(D.stats.map(s => [s.v, s.l]))}
      ${D.education.map(e => `<div class="item"><div class="row"><h3>${e.school}</h3><span class="muted">${e.when}</span></div><div>${e.degree}${e.gpa ? ` · GPA ${e.gpa}` : ''}</div>${e.note ? `<div class="muted" style="margin-top:6px">${e.note}</div>` : ''}</div>`).join('')}
      <div class="item"><h3>Publications</h3><ul>${D.publications.map(p => `<li>${p.title}<br><span class="muted">${p.venue}</span></li>`).join('')}</ul>${D.publicationsCode ? `<a class="btn" href="${D.publicationsCode}" target="_blank" rel="noopener">Code for the dysarthria work ↗</a>` : ''}${reads(D.publicationsReads)}</div>` }),
    contact: () => ({ tag: '// say hello', h: 'Contact', html: `<p style="margin-bottom:14px">${D.status}. Open to SDE, ML infrastructure and GPU / inference roles.</p>
      <button class="btn" data-copy="${D.contact.email}">✉ ${D.contact.email} <span class="muted">copy</span></button>
      <a class="btn" href="mailto:${D.contact.email}">Send email ↗</a><a class="btn" href="${D.contact.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn" href="${D.contact.github}" target="_blank" rel="noopener">GitHub ↗</a>
      <div style="margin-top:14px" class="muted">Resume</div>${D.resumePage ? `<a class="btn" href="${D.resumePage}">Read it here →</a>` : ''}${D.resumes.map(r => `<a class="btn" href="${r.href}" target="_blank">⤓ ${r.label}</a>`).join('')}
      ${window.Pidge ? '<div style="margin-top:14px" class="muted">Feeling quirky?</div><button class="btn" data-pidge="1">🐦 Send a note by pigeon</button>' : ''}
      <p class="muted" style="margin-top:10px">${D.location} · <a href="?plain">text-only version of this site</a></p>` })
  };

  let open = false, current = null, listeners = [];
  function render(key) {
    const [k, arg] = key.split(':');
    const r = R[k](arg);
    $tag.textContent = r.tag; $h.textContent = r.h; $body.innerHTML = r.html; $body.scrollTop = 0;
    $nav.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === (k === 'project' ? 'projects' : k)));
    gsap.from($body.children, { y: 18, opacity: 0, duration: 0.55, ease: 'power3.out', stagger: 0.05 });
    gsap.from([$tag, $h], { y: 12, opacity: 0, duration: 0.5, ease: 'power3.out', stagger: 0.05 });
  }
  const Sheet = {
    side(s) { el.classList.remove('left', 'right'); el.classList.add(s); },
    open(key) {
      if (key === current && open) return;
      const first = !open; current = key; open = true;
      if (first) {
        render(key);
        const dx = el.classList.contains('left') ? -60 : 60;
        gsap.fromTo(el, { autoAlpha: 0, x: dx, scale: 0.98 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.75, ease: 'expo.out' });
      } else {
        gsap.to($body.children, { opacity: 0, y: -8, duration: 0.16, ease: 'power2.in', stagger: 0.01, onComplete: () => render(key) });
      }
      listeners.forEach(f => f(key));
    },
    close() {
      if (!open) return; open = false; current = null;
      const dx = el.classList.contains('left') ? -40 : 40;
      gsap.to(el, { autoAlpha: 0, x: dx, duration: 0.35, ease: 'power3.in' });
      listeners.forEach(f => f(null));
    },
    get isOpen() { return open; },
    get current() { return current; },
    onChange(f) { listeners.push(f); },
    el
  };
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-k],[data-p],[data-copy],[data-pidge],.x');
    if (!t) return;
    if (t.classList.contains('x')) return Sheet.close();
    if (t.dataset.pidge) return window.Pidge?.note();
    if (t.dataset.k) return Sheet.open(t.dataset.k);
    if (t.dataset.p) return Sheet.open('project:' + t.dataset.p);
    if (t.dataset.copy) { navigator.clipboard?.writeText(t.dataset.copy); const s = t.querySelector('.muted'); if (s) { s.textContent = 'copied ✓'; setTimeout(() => s.textContent = 'copy', 1500); } }
  });
  // keep wheel/keys inside the sheet from reaching the 3D scene
  ['wheel', 'pointerdown', 'pointermove'].forEach(ev => el.addEventListener(ev, e => e.stopPropagation()));
  window.Sheet = Sheet;
})();
