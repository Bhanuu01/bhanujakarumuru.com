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
  @media (min-width:901px){.sheet nav{flex-wrap:wrap}}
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
  .sheet .back{all:unset;cursor:pointer;font-size:11px;color:var(--sh-accent);margin-bottom:10px;display:inline-block}
  /* size: fits its content (up to the window), and can be dragged. Width from the inner edge, height from the bottom (top on phones). */
  .sheet{bottom:auto;max-height:calc(100% - 32px)}
  .sheet .body{flex:1 1 auto;min-height:0}
  .sheet header,.sheet nav{flex:none}
  .sheet .grip{position:absolute;z-index:3;touch-action:none;outline:none}
  .sheet .grip::after{content:"";position:absolute;border-radius:4px;background:var(--sh-muted);opacity:0;transition:opacity .2s}
  .sheet:hover .grip::after,.sheet .grip:focus-visible::after,.sheet.dragging .grip::after{opacity:.55}
  .sheet .grip:hover::after,.sheet .grip:focus-visible::after{opacity:.9}
  .sheet .grip-x{top:0;bottom:0;width:12px;cursor:ew-resize}
  .sheet.right .grip-x{left:0}.sheet.left .grip-x{right:0}
  .sheet .grip-x::after{top:50%;left:4px;width:4px;height:46px;margin-top:-23px}
  .sheet .grip-y{left:0;right:0;bottom:0;height:12px;cursor:ns-resize}
  .sheet .grip-y::after{left:50%;bottom:4px;width:46px;height:4px;margin-left:-23px}
  .sheet.dragging,.sheet.dragging *{user-select:none;-webkit-user-select:none}
  @media (max-width:900px){
    .sheet,.sheet.right,.sheet.left{top:auto;bottom:0;left:0;right:0;width:100%;max-height:calc(100% - 56px);border-radius:var(--sh-radius,22px) var(--sh-radius,22px) 0 0;border-bottom:0}
    .sheet header{padding-top:24px}
    .sheet .grip-x{display:none}
    .sheet .grip-y{top:0;bottom:auto;height:22px;cursor:grab}
    .sheet .grip-y::after{top:8px;bottom:auto;opacity:.55}
  }
  /* every section opens at the same length; long ones scroll inside. Dragging still overrides it. */
  .sheet{height:calc(100% - 32px)}
  @media (max-width:900px){.sheet,.sheet.right,.sheet.left{height:72%}}
  .sheet .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  /* Contact as a text-message thread */
  .sheet .ch{display:flex;flex-direction:column;gap:8px;padding:2px}
  .sheet .ch .day{align-self:center;font-size:10.5px;font-weight:600;color:var(--sh-muted);margin-bottom:2px}
  .sheet .ch .m{max-width:82%;padding:9px 13px;border-radius:18px;font-size:14px;line-height:1.45;border:2px solid var(--sh-fg)}
  .sheet .ch .you{align-self:flex-end;background:#5B8DD6;color:#fff;border-bottom-right-radius:5px;border-color:#22161C}
  .sheet .ch .me{align-self:flex-start;background:var(--sh-card);color:var(--sh-fg);border-bottom-left-radius:5px}
  .sheet .ch .qr{display:flex;flex-wrap:wrap;gap:7px;margin-top:2px}
  .sheet .ch .qr>*{all:unset;cursor:pointer;border:2px solid #22161C;border-radius:16px;padding:7px 12px;font-size:12.5px;font-weight:600;background:#F5C33B;color:#1B1B22;transition:transform .15s}
  .sheet .ch .qr>*:hover{transform:translateY(-2px)}
  .sheet .ch .qr>*:focus-visible,.sheet .ch .in:focus-visible{outline:3px solid var(--sh-accent);outline-offset:2px}
  .sheet .ch .qr .muted{color:inherit}
  .sheet .ch .typing{align-self:flex-start;display:flex;gap:4px;padding:6px 8px}
  .sheet .ch .typing i{width:7px;height:7px;border-radius:50%;background:var(--sh-muted);animation:chdot 1.2s infinite}
  .sheet .ch .typing i:nth-child(2){animation-delay:.15s}.sheet .ch .typing i:nth-child(3){animation-delay:.3s}
  .sheet .ch .in{all:unset;cursor:pointer;box-sizing:border-box;margin-top:8px;display:flex;gap:8px;align-items:center;border:2px solid var(--sh-fg);border-radius:22px;padding:8px 8px 8px 14px;background:var(--sh-card);font-size:13px;color:var(--sh-muted)}
  .sheet .ch .in b{margin-left:auto;background:var(--sh-accent);color:var(--sh-bg);border-radius:50%;width:28px;height:28px;display:grid;place-items:center;flex:none}
  .sheet .ch .pop{opacity:0;transform:translateY(8px) scale(.97);animation:chin .35s cubic-bezier(.2,.8,.2,1) forwards}
  @keyframes chin{to{opacity:1;transform:none}}
  @keyframes chdot{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-4px);opacity:1}}
  @media (prefers-reduced-motion:reduce){.sheet .ch .pop{animation:none;opacity:1;transform:none}.sheet .ch .typing i{animation:none}}
  .sheet .pub-sum{font-size:13.5px;line-height:1.6;margin-top:10px}
  .sheet .pub-more summary{list-style:none;cursor:pointer;display:inline-block;margin-top:6px;font-size:12px;font-weight:700;color:var(--sh-accent);border-bottom:2px solid currentColor}
  .sheet .pub-more summary::-webkit-details-marker{display:none}
  .sheet .pub-more summary:focus-visible{outline:3px solid var(--sh-accent);outline-offset:2px}
  .sheet .pub-more .c,.sheet .pub-more[open] .o{display:none}.sheet .pub-more[open] .c{display:inline}
  .sheet .pub-more[open] summary{order:2}.sheet .pub-more[open]{display:flex;flex-direction:column;align-items:flex-start}
  .sheet .pub-more .pub-sum{margin-top:6px}
  /* About: quote, the route (newest first), hackathons, off the clock */
  .sheet .ab-q{font:italic 400 19px/1.35 var(--sh-display,serif);margin:2px 0 6px;padding-left:12px;border-left:4px solid var(--sh-accent)}
  .sheet .ab-l{font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--sh-accent);margin:18px 0 10px}
  .sheet .ab-l .muted{text-transform:none;letter-spacing:0;font-weight:500}
.sheet .ab-st>div{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:start;padding:11px 12px;border:1px solid var(--sh-line);border-radius:var(--sh-item-radius,12px);background:var(--sh-card);margin-bottom:8px}
.sheet .ab-st b{font-family:var(--sh-display,'Anton',sans-serif);font-weight:var(--sh-display-w,400);font-size:21px;line-height:1.1;color:var(--sh-accent)}
.sheet .ab-st h4{font-size:13.5px;font-weight:700;margin:0 0 2px}
.sheet .ab-st p{font-size:12px;line-height:1.5;color:var(--sh-muted);margin:0}
.sheet .item.xp{padding:12px 14px;margin-bottom:10px}
.sheet .xp-t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sheet .xp-g{margin-top:5px;font-size:13px;line-height:1.5}
.sheet .xp .pub-more summary{margin-top:4px}
.sheet .xp .pub-more ul{margin-top:8px}
  .sheet .ab-tl{position:relative;padding-left:26px}
  .sheet .ab-tl:before{content:"";position:absolute;left:8px;top:6px;bottom:8px;width:4px;background:var(--sh-accent);border-radius:3px}
  .sheet .ab-tl>div{position:relative;margin-bottom:13px}
  .sheet .ab-tl>div:before{content:"";position:absolute;left:-24px;top:3px;width:12px;height:12px;border-radius:50%;background:var(--sh-bg);border:3px solid var(--sh-fg)}
  .sheet .ab-tl>div.here:before{background:#7CFF9B;border-color:#1B1B22;box-shadow:0 0 0 4px rgba(124,255,155,.35);animation:abhere 2s infinite}
  @keyframes abhere{50%{box-shadow:0 0 0 8px rgba(124,255,155,.08)}}
  @media (prefers-reduced-motion:reduce){.sheet .ab-tl>div.here:before{animation:none}}
  .sheet .ab-tl small{font-size:10.5px;font-weight:700;color:var(--sh-muted);letter-spacing:.04em}
  .sheet .ab-tl b{display:block;font-size:14.5px;margin-top:1px}.sheet .ab-tl p{font-size:12.5px;line-height:1.5;color:var(--sh-muted);margin-top:2px}
  .sheet .ab-hk{display:flex;flex-direction:column;gap:7px}
  .sheet .ab-hk div{display:flex;justify-content:space-between;gap:10px;font-size:13px;border-bottom:1.5px dashed var(--sh-line);padding-bottom:6px}
  .sheet .ab-hk .muted{text-align:right}
  .sheet .ab-tags{display:flex;flex-wrap:wrap;gap:6px}.sheet .ab-tags span{font-size:12.5px;padding:5px 10px;border-radius:20px;background:var(--sh-chip);border:1.5px solid var(--sh-line)}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const el = document.createElement('aside');
  el.className = 'sheet right';
  el.innerHTML = `<header><div><div class="tag"></div><h2></h2></div><button class="x" aria-label="Close">✕</button></header><nav></nav><div class="body"></div><div class="grip grip-x" role="separator" aria-orientation="vertical" aria-label="Drag to change the panel's width (double-click to reset)" tabindex="0"></div><div class="grip grip-y" role="separator" aria-orientation="horizontal" aria-label="Drag to change the panel's height (double-click to reset)" tabindex="0"></div>`;
  document.body.appendChild(el);
  const $tag = el.querySelector('.tag'), $h = el.querySelector('h2'), $nav = el.querySelector('nav'), $body = el.querySelector('.body');
  const NAV = [['experience', 'Experience'], ['projects', 'Projects'], ['skills', 'Skills'], ['research', 'Research & teaching'], ['publications', 'Publications'], ['about', 'About'], ['contact', 'Contact']];
  $nav.innerHTML = NAV.map(([k, l]) => `<button data-k="${k}">${l}</button>`).join('');

  const chips = a => `<div class="chips">${a.map(s => `<span class="chip">${s}</span>`).join('')}</div>`;
  const metrics = m => `<div class="metrics">${m.map(([v, l]) => `<div class="metric"><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
  const more = h => `<details class="pub-more"><summary><span class="o">Read more ▾</span><span class="c">Show less ▴</span></summary><div style="width:100%">${h}</div></details>`;
  const reads = r => r?.length ? `<div class="reads"><div class="muted">Write-ups</div>${r.map(([l, h]) => `<a class="btn" href="${h}" target="_blank" rel="noopener">${l} ↗</a>`).join('')}</div>` : '';
  const kindLabel = { gpu: 'GPU / kernels', backend: 'distributed systems', ml: 'ML / MLOps', research: 'research' };

  const R = {
    projects: () => ({ tag: `// ${D.projects.length} projects`, h: 'Things I built', html:
      D.projects.map((p, i) => `<div class="item click" data-p="${p.id}"><div class="row"><h3>${String(i + 1).padStart(2, '0')} · ${p.name}</h3><span class="muted" style="font-size:10.5px"><span class="dot" style="background:${p.color}"></span>${kindLabel[p.kind]}</span></div>
        <div class="muted" style="margin-top:4px">${p.tagline}</div><div class="row" style="margin-top:8px"><span style="color:var(--sh-accent)">${p.metrics[0][0]} <span class="muted">${p.metrics[0][1]}</span></span><span class="muted">${p.link ? 'code ✓ · ' : ''}${p.reads ? 'case study ✓ · ' : ''}open →</span></div></div>`).join('') }),
    project: id => { const p = D.projects.find(x => x.id === id); return { tag: `// project · ${kindLabel[p.kind]}`, h: p.name, html:
      `<button class="back" data-k="projects">← all projects</button><div class="muted">${p.tagline}</div>${metrics(p.metrics)}${chips(p.stack)}<ul>${p.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
      ${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">View the code on GitHub ↗</a>` : ''}${reads(p.reads)}` }; },
    experience: () => ({ tag: '// work · latest first', h: 'Experience', html: `<div class="item xp"><div class="row"><h3>New York University</h3><span class="muted">${D.teaching.when}</span></div><div>Teaching Assistant</div><p class="xp-g">${D.teaching.short}</p>`
      + more(`<ul>${D.teaching.courses.map(c => `<li>${c}</li>`).join('')}</ul><button class="back" data-k="research" style="margin:8px 0 0">Research &amp; teaching →</button>`) + `</div>`
      + D.experience.map(e => `<div class="item xp"><div class="row"><h3>${e.org}</h3><span class="muted">${e.when}</span></div><div>${e.title}</div><div class="muted xp-t" title="${e.team} · ${e.where}">${e.team} · ${e.where}</div>${e.gist ? `<p class="xp-g">${e.gist}</p>` : ''}`
      + more(`${metrics(e.metrics)}<ul>${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>${chips(e.stack)}`) + `</div>`).join('') + reads(D.experience.flatMap(e => e.reads || [])) }), // short cards so all three show at once; the detail opens under Read more
    research: () => ({ tag: '// labs & classrooms', h: 'Research & teaching', html: `<div class="item"><div class="row"><h3>${D.teaching.title}</h3></div><div class="muted">${D.teaching.when}</div><ul>${D.teaching.courses.map(c => `<li>${c}</li>`).join('')}</ul></div>` + D.research.map(r => `<div class="item"><div class="row"><h3>${r.org}</h3></div><div>${r.title}</div><div class="muted">${r.when} · ${r.where}</div><ul>${r.bullets.map(b => `<li>${b}</li>`).join('')}</ul></div>`).join('') }),
    publications: () => ({ tag: `// ${D.publications.length} peer-reviewed papers`, h: 'Publications', html: D.publications.map(p => `<div class="item"><div class="row"><span class="muted">${p.venue}</span><span class="chip">${p.year}</span></div><h3 style="margin-top:6px">${p.link ? `<a href="${p.link}" target="_blank" rel="noopener" style="color:inherit">${p.title}</a>` : p.title}</h3>`
        + (p.authors ? `<div class="muted" style="margin-top:6px;font-size:12.5px">${p.authors.map(a => a === D.name ? `<b style="color:var(--sh-fg)">${a}</b>` : a).join(', ')}</div>` : '')
        + (p.detail ? `<div class="muted" style="margin-top:4px;font-size:12.5px">${p.detail}</div>` : '')
        + (p.summary ? `<p class="pub-sum">${p.summary[0]}</p><details class="pub-more"><summary><span class="o">Read more ▾</span><span class="c">Show less ▴</span></summary><p class="pub-sum">${p.summary[1]}</p></details>` : '')
        + (p.link ? `<a class="back" href="${p.link}" target="_blank" rel="noopener" style="margin:8px 0 0">Read the paper ↗</a>` : '') + `</div>`).join('') +
      `${D.publicationsIndex ? `<a class="btn" href="${D.publicationsIndex}" target="_blank" rel="noopener">All papers on dblp ↗</a>` : ''}` +
      `${D.publicationsCode ? `<a class="btn" href="${D.publicationsCode}" target="_blank" rel="noopener">Code for the dysarthria work ↗</a>` : ''}${reads(D.publicationsReads)}` }),
    skills: () => ({ tag: '// toolbox', h: 'Skills', html: D.skills.map(s => `<div class="item"><h3>${s.g}</h3>${chips(s.items)}</div>`).join('') }),
    about: () => { const A = D.about; return { tag: '// whoami', h: D.name, html: `<div class="ab">
      <div class="ab-l" style="margin-top:0">Areas of interest</div>
      <div class="ab-tags">${A.interests.map(t => `<span>${t}</span>`).join('')}</div>
      <p class="ab-q" style="margin-top:18px">“${A.quote}”</p>
      <div class="ab-l">The route so far <span class="muted">· latest stop first</span></div>
      <div class="ab-tl"><div class="here"><small>NOW</small><b>${A.now.t}</b><p>${A.now.d}</p></div>
        ${A.route.map(([w, t, d]) => `<div><small>${w}</small><b>${t}</b><p>${d}</p></div>`).join('')}</div>
      <div class="ab-l">Hackathons, 2026</div><div class="ab-hk">${A.hackathons.map(([n, d]) => `<div><b>${n}</b><span class="muted">${d}</span></div>`).join('')}</div>
      <div class="ab-l">Off the clock</div><div class="ab-tags">${A.life.map(([e, t]) => `<span>${e} ${t}</span>`).join('')}</div>
      <div style="margin:16px 0 4px"><button class="btn" data-k="skills">My skills →</button><button class="btn" data-k="research">Research &amp; teaching →</button><button class="btn" data-k="publications">Publications →</button></div>
    </div>` }; },
    contact: () => { const E = D.contact.email, msgs = [
        ['you', 'hey! just walked around your city 👀'],
        ['me', 'haha welcome! did you meet the bodega cat? 🐈'],
        ['you', 'i did. are you open to roles?'],
        ['me', `yes! SDE, ML infra and GPU / inference · ${D.status.split('·').pop().trim()}`],
        ['me', 'easiest way to reach me 👇']];
      let i = 0;
      return { tag: '// say hello', h: 'Contact', html: `<div class="ch" role="log" aria-label="A short chat about getting in touch">
        <div class="day">Today 9:41 · ${D.location}</div>
        ${msgs.map(([w, t]) => `<div class="m ${w} pop" style="animation-delay:${(i++ * 0.32).toFixed(2)}s"><span class="sr">${w === 'me' ? 'Bhanuja: ' : 'You: '}</span>${t}</div>`).join('')}
        <div class="qr pop" style="animation-delay:${(i++ * 0.32).toFixed(2)}s">
          <a href="mailto:${E}">✉ email me</a><button data-copy="${E}">📋 <span class="muted">copy email</span></button>
          <a href="${D.contact.linkedin}" target="_blank" rel="noopener">💼 LinkedIn</a><a href="${D.contact.github}" target="_blank" rel="noopener">🐙 GitHub</a>
          ${D.resumePage ? `<a href="${D.resumePage}">📄 resume</a>` : ''}${D.resumes.map(r => `<a href="${r.href}" target="_blank">⤓ ${r.label}</a>`).join('')}</div>
        <div class="typing pop" style="animation-delay:${(i++ * 0.32).toFixed(2)}s" aria-hidden="true"><i></i><i></i><i></i></div>
        ${window.Pidge ? `<button class="in pop" style="animation-delay:${(i++ * 0.32).toFixed(2)}s" data-pidge="1">Write a note… Pidge will carry it 🐦 <b aria-hidden="true">↑</b></button>`
                       : `<a class="in" href="mailto:${E}">Write a message… <b aria-hidden="true">↑</b></a>`}
      </div>` }; }
  };

  let open = false, current = null, listeners = [], sizeListeners = [];

  // ---------- size: remembered per visitor; desktop has width + height, phones only height ----------
  const phone = () => innerWidth <= 900;
  const KEY = 'sheet-size-v2'; // v2: old saved widths predate the fit-all-tabs default
  let size = {}; try { size = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(size)); } catch (e) {} };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lim = () => phone()
    ? { h: [Math.min(220, innerHeight * 0.3), innerHeight - 56] }
    : { w: [360, Math.max(360, Math.min(980, innerWidth - 120))], h: [240, innerHeight - 32] };
  const pinnedH = () => phone() ? size.hp != null : size.h != null;
  function emitResize() { sizeListeners.forEach(f => f()); }
  function applySize() {
    const L = lim();
    if (phone()) { el.style.width = ''; el.style.height = size.hp != null ? clamp(size.hp * innerHeight, ...L.h) + 'px' : ''; }
    else {
      // first open: just wide enough for every tab on one row (only while that leaves the city at least half the window); a width the visitor dragged to wins
      const tabsW = () => { const b = [...$nav.children]; if (!b.length || !b[0].offsetWidth) return 0; const cs = getComputedStyle($nav); return b.reduce((s, x) => s + x.offsetWidth, 0) + (b.length - 1) * (parseFloat(cs.columnGap) || 6) + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 4; };
      const fit = Math.ceil(tabsW());
      el.style.width = size.w != null ? clamp(size.w, ...L.w) + 'px' : fit && fit <= innerWidth * 0.5 ? Math.max(460, fit) + 'px' : '';
      el.style.height = size.h != null ? clamp(size.h, ...L.h) + 'px' : '';
    }
    emitResize();
  }
  function dragGrip(grip, axis) {
    let start = null;
    grip.addEventListener('pointerdown', e => {
      if (e.button) return;
      e.preventDefault(); try { grip.setPointerCapture(e.pointerId); } catch (err) {}
      gsap.killTweensOf(el, 'height');
      start = { x: e.clientX, y: e.clientY, w: el.offsetWidth, h: el.offsetHeight };
      el.classList.add('dragging');
      // follow the pointer anywhere on the page until it's released (capture phase, so the panel's own stopPropagation can't hide it)
      addEventListener('pointermove', move, true); addEventListener('pointerup', end, true); addEventListener('pointercancel', end, true);
    });
    const move = e => {
      if (!start) return;
      const L = lim();
      if (axis === 'x') {
        const d = el.classList.contains('left') ? e.clientX - start.x : start.x - e.clientX;
        size.w = clamp(start.w + d, ...L.w);
      } else if (phone()) {
        const h = start.h - (e.clientY - start.y);           // handle on top: drag up = taller
        el.style.height = clamp(h, 120, L.h[1]) + 'px'; emitResize(); return;
      } else size.h = clamp(start.h + (e.clientY - start.y), ...L.h);
      applySize();
    };
    const end = e => {
      if (!start) return;
      removeEventListener('pointermove', move, true); removeEventListener('pointerup', end, true); removeEventListener('pointercancel', end, true);
      el.classList.remove('dragging');
      if (axis === 'y' && phone()) {
        const h = el.offsetHeight;
        if (h < Math.min(200, innerHeight * 0.26)) { start = null; el.style.height = ''; Sheet.close(); return; } // flicked down: close
        size.hp = clamp(h, ...lim().h) / innerHeight; applySize();
      }
      start = null; save();
    };
    grip.addEventListener('dblclick', () => {                // back to "fit the content"
      const h0 = el.offsetHeight;
      if (axis === 'x') delete size.w; else if (phone()) delete size.hp; else delete size.h;
      save(); applySize();
      if (axis === 'y') { const h1 = el.offsetHeight; gsap.fromTo(el, { height: h0 }, { height: h1, duration: 0.4, ease: 'power3.out', clearProps: 'height', onUpdate: emitResize }); }
    });
    grip.addEventListener('keydown', e => {                  // arrows resize too
      const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!k) return; e.preventDefault();
      const step = e.shiftKey ? 80 : 24, L = lim();
      if (axis === 'x') size.w = clamp(el.offsetWidth + (el.classList.contains('left') ? k[0] : -k[0]) * step, ...L.w);
      else if (phone()) size.hp = clamp(el.offsetHeight - k[1] * step, ...L.h) / innerHeight;
      else size.h = clamp(el.offsetHeight + k[1] * step, ...L.h);
      save(); applySize();
    });
  }
  dragGrip(el.querySelector('.grip-x'), 'x');
  dragGrip(el.querySelector('.grip-y'), 'y');
  addEventListener('resize', () => { if (open) applySize(); });
  function render(key, glideIt) {
    const [k, arg] = key.split(':');
    const r = R[k](arg);
    const glide = glideIt && !pinnedH();
    const h0 = glide ? el.offsetHeight : 0;
    $tag.textContent = r.tag; $h.textContent = r.h; $body.innerHTML = r.html; $body.scrollTop = 0;
    if (glide) { const h1 = el.offsetHeight; if (Math.abs(h1 - h0) > 2) gsap.fromTo(el, { height: h0 }, { height: h1, duration: 0.45, ease: 'power3.out', clearProps: 'height', onUpdate: emitResize, onComplete: emitResize }); }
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
        applySize(); render(key);
        const dx = el.classList.contains('left') ? -60 : 60;
        if (phone()) gsap.fromTo(el, { autoAlpha: 0, y: 80, x: 0, scale: 1 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'expo.out' });
        else gsap.fromTo(el, { autoAlpha: 0, x: dx, y: 0, scale: 0.98 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.75, ease: 'expo.out' });
      } else {
        gsap.to($body.children, { opacity: 0, y: -8, duration: 0.16, ease: 'power2.in', stagger: 0.01, onComplete: () => render(key, true) });
      }
      listeners.forEach(f => f(key));
    },
    close() {
      if (!open) return; open = false; current = null;
      const dx = el.classList.contains('left') ? -40 : 40;
      gsap.to(el, phone() ? { autoAlpha: 0, y: 60, duration: 0.3, ease: 'power3.in' } : { autoAlpha: 0, x: dx, duration: 0.35, ease: 'power3.in' });
      listeners.forEach(f => f(null));
    },
    get isOpen() { return open; },
    get current() { return current; },
    onChange(f) { listeners.push(f); },
    onResize(f) { sizeListeners.push(f); }, // fires while the visitor drags the panel or it glides to a new height
    el
  };
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-k],[data-p],[data-copy],[data-pidge],.x');
    if (!t) return;
    if (t.classList.contains('x')) return Sheet.close();
    if (t.dataset.pidge) return window.Pidge?.note();
    if (t.dataset.k) return Sheet.open(t.dataset.k);
    if (t.dataset.p) return Sheet.open('project:' + t.dataset.p);
    if (t.dataset.copy) { navigator.clipboard?.writeText(t.dataset.copy).catch(() => {}); const s = t.querySelector('.muted'); if (s) { const o = s.dataset.o || (s.dataset.o = s.textContent); s.textContent = 'copied ✓'; setTimeout(() => s.textContent = o, 1500); } }
  });
  // keep wheel/keys inside the sheet from reaching the 3D scene
  ['wheel', 'pointerdown', 'pointermove'].forEach(ev => el.addEventListener(ev, e => e.stopPropagation()));
  window.Sheet = Sheet;
})();
