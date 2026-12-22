// Pidge — a New York pigeon who chats about Bhanuja and carries notes.
// Drop-in: <script src="pidge.js"></script> after data.js (and gsap / sheet.js if the page has them).
// Theme with CSS vars on :root: --pd-bg --pd-fg --pd-accent --pd-accent-2 --pd-muted --pd-line --pd-font --pd-display
// Everything runs in the browser. Answers come from window.PORTFOLIO; notes open the visitor's own mail app (mailto:),
// so nothing is sent anywhere by this script.
(function () {
  const D = window.PORTFOLIO;
  if (!D) return;
  const G = window.gsap;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const first = D.first || D.name.split(' ')[0];

  // ---------- cartoon pigeon (original SVG) ----------
  const pigeon = (cls = '') => `
  <svg class="pd-bird ${cls}" viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <linearGradient id="pdNeck" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5FB38A"/><stop offset=".55" stop-color="#4E9E8F"/><stop offset="1" stop-color="#8A68B8"/></linearGradient>
      <linearGradient id="pdBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7BEC8"/><stop offset="1" stop-color="#8E97A3"/></linearGradient>
    </defs>
    <g class="pd-feet"><path d="M50 98 l-4 10 M50 98 l1 10 M50 98 l5 9" stroke="#D9645A" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M68 98 l-3 10 M68 98 l2 10 M68 98 l6 8" stroke="#D9645A" stroke-width="3.2" stroke-linecap="round" fill="none"/></g>
    <path d="M22 70 q-12 6 -14 18 q12 -2 22 -8z" fill="#6E7682"/>
    <ellipse cx="60" cy="74" rx="34" ry="27" fill="url(#pdBody)" stroke="#1B1B22" stroke-width="2.4"/>
    <path class="pd-wing" d="M40 66 q18 -10 38 4 q-6 20 -30 18 q-12 -4 -8 -22z" fill="#7C8591" stroke="#1B1B22" stroke-width="2.2"/>
    <path d="M50 76 h20 M52 82 h16" stroke="#1B1B22" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    <g class="pd-head">
      <path d="M70 62 q4 -14 -2 -22 q14 2 16 18 q-4 8 -14 4z" fill="url(#pdNeck)" stroke="#1B1B22" stroke-width="2.2"/>
      <circle cx="76" cy="36" r="17" fill="#A9B1BB" stroke="#1B1B22" stroke-width="2.4"/>
      <path d="M90 37 l13 4 l-12 4z" fill="#3A3A42" stroke="#1B1B22" stroke-width="1.6" stroke-linejoin="round"/>
      <ellipse cx="91" cy="35" rx="3.4" ry="2.4" fill="#F1EEE8"/>
      <g class="pd-eye"><circle cx="80" cy="32" r="6.2" fill="#fff" stroke="#1B1B22" stroke-width="1.8"/><circle cx="81" cy="32" r="3.8" fill="#F08A24"/><circle cx="81.6" cy="32" r="1.9" fill="#1B1B22"/><circle cx="82.6" cy="30.8" r=".8" fill="#fff"/></g>
      <path class="pd-lid" d="M73.5 32 a6.5 6.5 0 0 1 13 0z" fill="#A9B1BB" stroke="#1B1B22" stroke-width="1.6" transform="scale(1 0)" style="transform-origin:80px 26px"/>
      <path d="M60 24 q14 -16 32 -2 l-4 4 q-12 -6 -26 2z" fill="#F5C33B" stroke="#1B1B22" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M86 22 q10 0 14 5 q-8 1 -15 -1z" fill="#F5C33B" stroke="#1B1B22" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="74" cy="15" r="2.4" fill="#1B1B22"/>
    </g>
  </svg>`;
  const envelope = `<svg viewBox="0 0 40 28" width="34" aria-hidden="true"><rect x="1.5" y="1.5" width="37" height="25" rx="3" fill="#FFF8EC" stroke="#1B1B22" stroke-width="2.4"/><path d="M2 3 l18 13 l18 -13" fill="none" stroke="#1B1B22" stroke-width="2.4"/><circle cx="20" cy="17" r="3.2" fill="#E0533D"/></svg>`;

  // ---------- styles ----------
  const css = `
  .pd{--b:var(--pd-bg,#FFF8EC);--f:var(--pd-fg,#1B1B22);--a:var(--pd-accent,#F5C33B);--a2:var(--pd-accent-2,#E0533D);--m:var(--pd-muted,#6d6a66);--l:var(--pd-line,#e6d9c3);
    font-family:var(--pd-font,'Geist Mono',ui-monospace,monospace);color:var(--f)}
  .pd *{box-sizing:border-box}
  .pd-launch{position:fixed;right:calc(22px + var(--pd-shift,0px));bottom:22px;z-index:60;width:84px;height:84px;border-radius:50%;border:2.5px solid var(--f);background:var(--b);box-shadow:4px 4px 0 var(--f);
    cursor:pointer;padding:6px;display:grid;place-items:center;transition:translate .15s,rotate .15s,box-shadow .15s}
  .pd-launch:hover{translate:-1px -1px;rotate:-4deg;box-shadow:6px 6px 0 var(--f)}
  .pd-launch:active{translate:2px 2px;box-shadow:1px 1px 0 var(--f)}
  .pd-launch .pd-bird{width:72px;height:72px}
  .pd-dot{position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;background:var(--a2);border:2px solid var(--f);color:#fff;font-size:10px;display:grid;place-items:center;font-weight:700}
  .pd-tease{position:fixed;right:calc(118px + var(--pd-shift,0px));bottom:58px;z-index:60;background:var(--b);border:2px solid var(--f);box-shadow:3px 3px 0 var(--f);padding:9px 12px;font-size:12px;max-width:230px;line-height:1.45;cursor:pointer;visibility:hidden}
  .pd-tease:after{content:'';position:absolute;right:-9px;bottom:14px;width:14px;height:14px;background:var(--b);border-right:2px solid var(--f);border-top:2px solid var(--f);transform:rotate(45deg)}
  .pd-panel{position:fixed;right:calc(22px + var(--pd-shift,0px));bottom:122px;z-index:61;width:min(390px,calc(100vw - 28px));height:min(590px,calc(100vh - 150px));background:var(--b);border:2.5px solid var(--f);
    border-radius:16px;box-shadow:7px 7px 0 var(--f);display:flex;flex-direction:column;overflow:hidden;visibility:hidden;transform-origin:100% 100%}
  .pd-head-row{display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--a);border-bottom:2.5px solid var(--f)}
  .pd-head-row .pd-bird{width:46px;height:46px;flex:none;background:var(--b);border:2px solid var(--f);border-radius:50%;padding:2px}
  .pd-head-row b{font-family:var(--pd-display,'Archivo',sans-serif);font-weight:900;font-size:19px;letter-spacing:-.01em;display:block;line-height:1}
  .pd-head-row small{font-size:10.5px;color:var(--f);opacity:.75}
  .pd-x{all:unset;cursor:pointer;margin-left:auto;width:30px;height:30px;display:grid;place-items:center;border:2px solid var(--f);background:var(--b);box-shadow:2px 2px 0 var(--f);font-size:13px}
  .pd-x:active{transform:translate(2px,2px);box-shadow:none}
  .pd-tabs{display:flex;border-bottom:2px solid var(--f)}
  .pd-tabs button{all:unset;cursor:pointer;flex:1;text-align:center;padding:9px 0;font-size:12px;font-weight:600}
  .pd-tabs button+button{border-left:2px solid var(--f)}
  .pd-tabs button.on{background:var(--f);color:var(--b)}
  .pd-view{flex:1;display:none;flex-direction:column;min-height:0}
  .pd-view.on{display:flex}
  .pd-log{flex:1;overflow-y:auto;padding:14px 12px 6px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
  .pd-log::-webkit-scrollbar{width:6px}.pd-log::-webkit-scrollbar-thumb{background:var(--l);border-radius:6px}
  .pd-msg{display:flex;gap:7px;align-items:flex-end;max-width:92%}
  .pd-msg .av{width:28px;height:28px;flex:none;border:1.5px solid var(--f);border-radius:50%;background:var(--b);padding:1px}
  .pd-msg .av .pd-bird{width:24px;height:24px}
  .pd-bub{padding:9px 11px;font-size:12.3px;line-height:1.55;border:2px solid var(--f);border-radius:12px 12px 12px 3px;background:var(--pd-card,#fff);white-space:pre-wrap;word-break:break-word}
  .pd-msg.me{align-self:flex-end;flex-direction:row-reverse}
  .pd-msg.me .pd-bub{background:var(--a);border-radius:12px 12px 3px 12px}
  .pd-acts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 0 35px}
  .pd-acts button,.pd-chips button{all:unset;cursor:pointer;font-size:11px;padding:5px 9px;border:1.8px solid var(--f);background:var(--b);box-shadow:2px 2px 0 var(--f);transition:background .15s}
  .pd-acts button:hover,.pd-chips button:hover{background:var(--a)}
  .pd-acts button:active,.pd-chips button:active{transform:translate(2px,2px);box-shadow:none}
  .pd-typing span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:var(--f);animation:pdb 1s infinite}
  .pd-typing span:nth-child(2){animation-delay:.15s}.pd-typing span:nth-child(3){animation-delay:.3s}
  @keyframes pdb{0%,80%,100%{transform:translateY(0);opacity:.35}40%{transform:translateY(-4px);opacity:1}}
  .pd-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 12px 4px;scrollbar-width:none}
  .pd-chips button{white-space:nowrap}
  .pd-form{display:flex;gap:8px;padding:10px 12px 12px;border-top:2px solid var(--f)}
  .pd-form input{flex:1;min-width:0;font:inherit;font-size:12.5px;padding:9px 10px;border:2px solid var(--f);background:var(--pd-card,#fff);outline:none;color:var(--f)}
  .pd-form input:focus,.pd-note input:focus,.pd-note textarea:focus{box-shadow:0 0 0 3px var(--a)}
  .pd-send{all:unset;cursor:pointer;padding:0 13px;border:2px solid var(--f);background:var(--a2);color:#fff;font-weight:700;font-size:13px;box-shadow:2px 2px 0 var(--f)}
  .pd-send:active{transform:translate(2px,2px);box-shadow:none}
  .pd-note{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:12px;position:relative}
  .pd-step{display:flex;flex-direction:column;gap:10px}
  .pd-note label{margin-bottom:-6px}
  .pd-note h4{font-family:var(--pd-display,'Archivo',sans-serif);font-weight:900;font-size:22px;line-height:1.05;letter-spacing:-.01em}
  .pd-note p{color:var(--m);line-height:1.5}
  .pd-moods{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
  .pd-moods button{all:unset;cursor:pointer;border:2px solid var(--f);background:var(--pd-card,#fff);padding:8px 4px;text-align:center;font-size:10.5px;line-height:1.25;box-shadow:2px 2px 0 var(--f);transition:background .15s,transform .15s}
  .pd-moods button i{display:block;font-style:normal;font-size:22px;margin-bottom:3px}
  .pd-moods button.on{background:var(--a);transform:translate(-1px,-1px) rotate(-2deg)}
  .pd-note label{font-size:11px;font-weight:600;margin-bottom:-5px}
  .pd-note input,.pd-note textarea{font:inherit;font-size:12.5px;padding:9px 10px;border:2px solid var(--f);background:var(--pd-card,#fff);outline:none;color:var(--f);resize:none}
  .pd-note .row{display:flex;gap:8px}
  .pd-note .row>*{flex:1}
  .pd-big{all:unset;cursor:pointer;text-align:center;padding:11px;border:2.5px solid var(--f);background:var(--a2);color:#fff;font-weight:700;font-size:13px;box-shadow:3px 3px 0 var(--f)}
  .pd-big:active{transform:translate(2px,2px);box-shadow:none}
  .pd-ghost{all:unset;cursor:pointer;text-align:center;padding:9px;border:2px dashed var(--f);font-size:12px}
  .pd-fly{position:absolute;left:50%;top:40%;width:90px;pointer-events:none;z-index:5;visibility:hidden}
  .pd-fly .pd-bird{width:90px;height:90px}
  .pd-fly .env{position:absolute;left:52px;top:58px}
  .pd-done{display:none;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:20px 10px}
  .pd-done .big{font-size:46px}
  .pd-bird .pd-head{transform-origin:70px 60px;animation:pdbob 2.4s ease-in-out infinite}
  @keyframes pdbob{0%,60%,100%{transform:translate(0,0)}70%{transform:translate(4px,1px)}80%{transform:translate(-1px,0)}}
  .pd-bird .pd-lid{animation:pdblink 4.2s infinite}
  @keyframes pdblink{0%,92%,100%{transform:scale(1,0)}95%{transform:scale(1,1)}}
  @media (prefers-reduced-motion: reduce){.pd-bird .pd-head,.pd-bird .pd-lid{animation:none}}
  @media (max-width:520px){.pd-panel{right:8px;bottom:104px;width:calc(100vw - 16px)}.pd-tease{display:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- DOM ----------
  const root = document.createElement('div'); root.className = 'pd'; root.style.setProperty('--pd-shift', '0px');
  root.innerHTML = `
  <div class="pd-tease" role="button" tabindex="0">coo! 👋 I'm Pidge. Ask me anything about ${first} — or send a note by pigeon 💌</div>
  <button class="pd-launch" aria-label="Chat with Pidge the pigeon" aria-expanded="false">${pigeon()}<span class="pd-dot">1</span></button>
  <section class="pd-panel" role="dialog" aria-label="Chat with Pidge">
    <div class="pd-head-row">${pigeon()}<div><b>Pidge</b><small>${first}'s NYC pigeon · replies in 1 coo</small></div><button class="pd-x" aria-label="Close">✕</button></div>
    <div class="pd-tabs" role="tablist"><button class="on" data-v="chat" role="tab">💬 Ask Pidge</button><button data-v="note" role="tab">💌 Send a note</button></div>
    <div class="pd-view on" data-v="chat">
      <div class="pd-log" aria-live="polite"></div>
      <div class="pd-chips"></div>
      <form class="pd-form" autocomplete="off"><input placeholder="ask about projects, Amazon, CUDA…" aria-label="Message"><button class="pd-send" aria-label="Send">➤</button></form>
    </div>
    <div class="pd-view" data-v="note">
      <div class="pd-note">
        <div class="pd-fly">${pigeon()}<span class="env">${envelope}</span></div>
        <div class="pd-step">
          <h4>Tie a note to my leg 🐦</h4>
          <p>Pick a vibe, write a line, and I'll fly it to ${first}'s inbox. (Technically your email app does the flying. Pigeon union rules.)</p>
          <div class="pd-moods"></div>
          <label for="pd-n">Your name</label><input id="pd-n" placeholder="Ada Lovelace">
          <label for="pd-m">Message</label><textarea id="pd-m" rows="4" placeholder="Loved the MoE kernels — want to chat about…"></textarea>
          <button class="pd-big pd-go">Send by pigeon 🐦💨</button>
          <button class="pd-ghost pd-copy">📋 or just copy ${D.contact.email}</button>
        </div>
        <div class="pd-done"><div class="big">📬</div><h4>Coo-rier dispatched!</h4><p>Your email app should be open with the note ready — hit send there and ${first} will get it.</p><button class="pd-ghost pd-again">✍️ write another</button></div>
      </div>
    </div>
  </section>`;
  document.body.appendChild(root);
  const $ = s => root.querySelector(s);
  const launch = $('.pd-launch'), panel = $('.pd-panel'), tease = $('.pd-tease'), log = $('.pd-log'), chips = $('.pd-chips'), input = $('.pd-form input');

  // keep page-level keyboard shortcuts (e.g. the typing keyboard) from firing while typing here
  ['keydown', 'keyup', 'keypress', 'wheel', 'pointerdown'].forEach(ev => root.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'keydown' && e.key === 'Escape') Pidge.close(); }));

  // ---------- open / close ----------
  let open = false, greeted = false;
  const anim = (el, from, to) => G ? G.fromTo(el, from, to) : Object.assign(el.style, { visibility: to.autoAlpha === 0 ? 'hidden' : 'visible', opacity: to.autoAlpha ?? 1 });
  function show() {
    if (open) return; open = true; launch.setAttribute('aria-expanded', 'true'); $('.pd-dot')?.remove(); hideTease();
    anim(panel, { autoAlpha: 0, scale: 0.6, y: 30, rotate: 4 }, { autoAlpha: 1, scale: 1, y: 0, rotate: 0, duration: reduce ? 0 : 0.6, ease: 'back.out(1.6)' });
    if (!greeted) { greeted = true; greet(); }
    setTimeout(() => input.focus(), 250);
  }
  function hide() {
    if (!open) return; open = false; launch.setAttribute('aria-expanded', 'false');
    anim(panel, { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 0.7, y: 20, duration: reduce ? 0 : 0.3, ease: 'power3.in' });
  }
  launch.onclick = () => open ? hide() : show();
  $('.pd-x').onclick = hide;
  function hideTease() { G ? G.to(tease, { autoAlpha: 0, x: 10, duration: reduce ? 0 : 0.25, overwrite: true }) : (tease.style.visibility = 'hidden'); }
  tease.onclick = show;
  setTimeout(() => { if (!open && G) G.fromTo(tease, { autoAlpha: 0, x: 20, scale: 0.9 }, { autoAlpha: 1, x: 0, scale: 1, duration: reduce ? 0 : 0.6, ease: 'back.out(2)', overwrite: true }); }, reduce ? 1500 : 4200);
  setTimeout(() => { if (!open) hideTease(); }, 15000);
  if (G && !reduce) G.to(launch, { y: -6, duration: 0.5, ease: 'power2.out', yoyo: true, repeat: 3, repeatDelay: 0.05, delay: 4.2 });

  // tabs
  root.querySelectorAll('.pd-tabs button').forEach(b => b.onclick = () => tab(b.dataset.v));
  function tab(v) {
    root.querySelectorAll('.pd-tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
    root.querySelectorAll('.pd-view').forEach(x => x.classList.toggle('on', x.dataset.v === v));
    if (G && !reduce) G.from(root.querySelector(`.pd-view[data-v="${v}"]`).children, { y: 10, opacity: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' });
  }

  // move launcher/panel out from under the slide-out sheet
  const dodge = key => {
    const el = Sheet.el, wide = el.offsetWidth > innerWidth * 0.7;
    const shift = key && !wide ? Math.max(0, innerWidth - el.offsetLeft - 4) : 0;
    if (G) {
      G.to(root, { '--pd-shift': shift + 'px', duration: reduce ? 0 : 0.6, ease: 'power3.out', overwrite: 'auto' });
      G.to(launch, { autoAlpha: key && wide ? 0 : 1, duration: 0.3, overwrite: 'auto' });
    } else root.style.setProperty('--pd-shift', shift + 'px');
    if (key && wide) hide();
  };
  if (window.Sheet?.onChange) window.Sheet.onChange(dodge);
  if (window.Sheet?.onResize) window.Sheet.onResize(() => { if (Sheet.isOpen) dodge(Sheet.current); }); // panel dragged wider/narrower

  // ---------- chat brain (all local, from data.js) ----------
  const norm = s => s.toLowerCase().replace(/[^a-z0-9+#.\s-]/g, ' ');
  const toks = s => norm(s).split(/\s+/).filter(w => w.length > 1);
  const stop = new Set('the a an is are was were do does did you your me my i to of and or in on for with what whats who how about tell can could would please pidge bhanuja bhanujas'.split(' '));
  const projIndex = D.projects.map(p => ({ p, words: new Set(toks([p.name, p.tagline, p.stack.join(' '), p.id].join(' ')).filter(w => !stop.has(w))) }));
  const allSkills = D.skills.flatMap(g => g.items.map(i => ({ i, g: g.g })));
  const where = term => {
    const t = term.toLowerCase();
    return [...D.experience.filter(e => e.stack.some(s => s.toLowerCase().includes(t))).map(e => e.org),
            ...D.projects.filter(p => p.stack.some(s => s.toLowerCase().includes(t))).map(p => p.name)];
  };
  const openSheet = k => () => { window.Sheet ? (hide(), Sheet.open(k)) : null; };
  const jokes = [
    'Why did the GPU kernel break up with the CPU? It needed more space… in shared memory. 🥁',
    `I asked ${first} for a race condition joke. ${first} said "zero over-admissions" and walked away. Brutal.`,
    'A pigeon walks into a bar. Orders 3.38× faster than everyone else. Bit-exact, too. 🐦',
    'There are 10 kinds of pigeons: ones that understand binary, and ones that just want your bagel. 🥯'
  ];
  let jokeI = 0;

  const intents = [
    { re: /^(hi|hey|hello|yo|sup|hiya|hola|howdy|gm|good (morning|evening|afternoon))\b/, run: () => ({ t: `Coo! 👋 Hey there. I'm Pidge — I live on a water tower above ${first}'s desk and I know everything about the work. What do you want to know?` }) },
    { re: /\b(thanks|thank you|ty|thx|cool|nice|awesome|great)\b/, run: () => ({ t: 'Coo-l 😎 Anything else? I work for breadcrumbs.' }) },
    { re: /\b(joke|funny|laugh|lol)\b/, run: () => ({ t: jokes[jokeI++ % jokes.length] }) },
    { re: /\b(pizza|bagel|hot ?dog|bodega|subway|taxi|nyc|new york|manhattan|brooklyn)\b/, run: () => ({ t: `${first} is based in ${D.location} 🗽 — studying at NYU. My official position: dollar slice > everything. Want to talk shop instead?` , a: [['🗽 About ' + first, openSheet('about')]] }) },
    { re: /\b(hire|hiring|recruit|job offer|opening|role|position|available|open to|opportunit)/, run: () => ({ t: `Good news: ${first} is open to SDE, ML infrastructure and GPU / inference roles. ${D.status}. Want me to carry a note? 💼`, a: [['💌 Send a note', () => tab('note')], ['📄 Resume', () => window.open(D.resumes[0].href, '_blank')]] }) },
    { re: /\b(contact|email|e-mail|reach|mail|linkedin|github|connect|talk to)\b/, run: () => ({ t: `You can reach ${first} at ${D.contact.email}.\nLinkedIn: ${D.contact.linkedin.replace('https://', '')}\nGitHub: ${D.contact.github.replace('https://', '')}\nOr I can fly a note over myself 🐦`, a: [['💌 Send a note', () => tab('note')], ['📋 Copy email', copyEmail], ['LinkedIn ↗', () => window.open(D.contact.linkedin, '_blank')], ['GitHub ↗', () => window.open(D.contact.github, '_blank')]] }) },
    { re: /\b(resume|cv)\b/, run: () => ({ t: 'Two flavours, both fresh 🥐', a: (D.resumePage ? [['📄 Read it here', () => { location.href = D.resumePage; }]] : []).concat(D.resumes.map(r => ['⤓ ' + r.label, () => window.open(r.href, '_blank')])) }) },
    { re: /\b(amazon|intern(ship)?|aws|bedrock|agentcore|dynamo|session)/, run: () => { const e = D.experience[0]; return { t: `At ${e.org} (${e.when}), ${first} was a ${e.title} on ${e.team}.\n• Designed a session-management layer for an agentic-AI platform: 1M+ session records.\n• Cut P95 session-list latency from 10s+ to ~1s with a single-table DynamoDB design, 3 GSIs and cursor pagination.\n• Built token-budget and per-tool latency observability for multi-agent runs.`, a: [['💼 Full experience', openSheet('experience')]] }; } },
    { re: /\b(salesup|yellowlake|kolkata|crm|rag|email campaign)/, run: () => { const e = D.experience[1]; return { t: `At ${e.org} (${e.when}) — promoted from intern — ${first} built an LLM + RAG email-campaign backend (+25% engagement, −40% manual work) and Flask microservices for a B2B CRM (+40% throughput, −25% P99 latency).`, a: [['💼 Full experience', openSheet('experience')]] }; } },
    { re: /\b(experience|work(ed)?|job|career|companies|employ)/, run: () => ({ t: D.experience.map(e => `• ${e.org} — ${e.title} (${e.when})`).join('\n') + `\nPlus research at NYU and TA-ing GPU programming & OS. Which one?`, a: [['Amazon', () => answer('amazon')], ['SalesUp', () => answer('salesup')], ['🔬 Research', () => answer('research')]] }) },
    { re: /\b(research|lab|paper|publication|publish|robot|robomaster|lind|secure systems|dysarthria)/, run: () => ({ t: `${D.research.map(r => `• ${r.title} — ${r.org} (${r.when})`).join('\n')}\n\nPublications:\n${D.publications.map(p => `• ${p.title} (${p.venue.split('(')[0].trim()}, ${p.year})`).join('\n')}`, a: [['🔬 Research details', openSheet('research')]] }) },
    { re: /\b(teach|ta\b|teaching assistant|course)/, run: () => ({ t: `${first} is a ${D.teaching.title} (${D.teaching.when}) for:\n${D.teaching.courses.map(c => '• ' + c).join('\n')}` }) },
    { re: /\b(hobb|hobbies|fun\b|free time|spare time|weekend|interests?|outside (of )?work|badminton|cook|food|restaurant)/, run: () => ({ t: `Off the clock, ${first} is ${D.about.life.map(([e, t]) => `${e} ${t}`).join(', ')}. Right now: ${D.about.now.t.toLowerCase()}.`, a: [['🧭 The route so far', openSheet('about')]] }) },
    { re: /\b(school|study|studies|university|nyu|degree|gpa|masters?|ms\b|education|college|nit|graduat)/, run: () => ({ t: D.education.map(e => `🎓 ${e.degree} — ${e.school} (${e.when})${e.gpa ? ', GPA ' + e.gpa : ''}`).join('\n') }) },
    { re: /\b(fast(est)?|proud|best|impressive|coolest|favou?rite|biggest|highlight)/, run: () => ({ t: `Pidge's pick: MoEHotspot 🏆 — bit-exact Triton kernels for Mixtral-8x7B on an H200. Decode runs 1.31–3.38× faster than stock, uses 12–47% less energy, and 0 of 72,640 stress cases differ in a single bit.`, a: [['Open MoEHotspot', openSheet('project:moe')]] }) },
    { re: /\b(projects?|built|build|made|portfolio|side|repos?|working on)\b/, run: () => ({ t: `${first} has built ${D.projects.length} things worth a visit:\n` + D.projects.map((p, i) => `${i + 1}. ${p.name} — ${p.tagline}`).join('\n'), a: D.projects.slice(0, 4).map(p => [p.name, () => answer(p.name)]).concat([['🗂 All projects', openSheet('projects')]]) }) },
    { re: /\b(skills?|stack|languages?|tech|tools?|know)\b/, run: q => {
        const hit = allSkills.filter(s => q.includes(s.i.toLowerCase().split(/[ (/]/)[0].toLowerCase()) && s.i.length > 1);
        if (hit.length) { const s = hit[0], w = where(s.i.split(' ')[0]); return { t: `Yep — ${s.i} is in ${first}'s toolbox (${s.g}).${w.length ? ` Used it in: ${[...new Set(w)].join(', ')}.` : ''}` }; }
        return { t: D.skills.map(g => `• ${g.g}: ${g.items.slice(0, 6).join(', ')}${g.items.length > 6 ? '…' : ''}`).join('\n'), a: [['🧰 Full skills', openSheet('skills')]] };
      } },
    { re: /\b(who|about|yourself|introduce|summary|background|bio)\b/, run: () => ({ t: `${D.name} — ${D.role}.\n${D.intro}\n${D.status}.`, a: [['🙋 About', openSheet('about')], ['🗂 Projects', () => answer('projects')]] }) },
    { re: /\b(where|location|based|live|city)\b/, run: () => ({ t: `${D.location} 🗽 — same as me. Though I have a better view.` }) },
    { re: /\b(pidge|pigeon|bird|you real|are you (a )?(bot|ai))\b/, run: () => ({ t: `I'm a very well-read pigeon 🐦 (okay, a small script that knows ${first}'s resume by heart). No data leaves your browser — I just read from this page.` }) }
  ];
  function projectMatch(q) {
    const words = toks(q).filter(w => !stop.has(w));
    let best = null, bestScore = 0;
    for (const { p, words: pw } of projIndex) {
      let s = 0;
      if (norm(q).includes(p.name.toLowerCase())) s += 5;
      for (const w of words) if (pw.has(w)) s += w.length > 3 ? 1.5 : 1;
      if (s > bestScore) { bestScore = s; best = p; }
    }
    return bestScore >= 1.5 ? best : null;
  }
  function brain(q) {
    const s = norm(q).trim();
    const p = projectMatch(s);
    if (p && !/\b(projects|all)\b/.test(s)) return {
      t: `${p.name} — ${p.tagline}.\n` + p.metrics.map(([v, l]) => `• ${v} ${l}`).join('\n') + `\nBuilt with ${p.stack.join(', ')}.`,
      a: [['Open ' + p.name, openSheet('project:' + p.id)]].concat(p.link ? [['GitHub ↗', () => window.open(p.link, '_blank')]] : []).concat(p.reads?.length ? [['Case study ↗', () => window.open(p.reads[0][1], '_blank')]] : [])
    };
    for (const it of intents) if (it.re.test(s)) return it.run(s);
    return { t: `Coo…? 🤔 I'm just a pigeon. Try asking about ${first}'s projects, the Amazon internship, CUDA/Triton work, research, skills — or how to get in touch.`, a: [['💼 Experience', () => answer('experience')], ['🗂 Projects', () => answer('projects')], ['💌 Contact', () => answer('contact')]] };
  }

  // ---------- chat UI ----------
  function bubble(who, text) {
    const m = document.createElement('div'); m.className = 'pd-msg' + (who === 'me' ? ' me' : '');
    m.innerHTML = (who === 'me' ? '' : `<div class="av">${pigeon()}</div>`) + `<div class="pd-bub"></div>`;
    m.querySelector('.pd-bub').textContent = text;
    log.appendChild(m); if (G && !reduce) G.from(m, { y: 12, opacity: 0, scale: 0.96, duration: 0.35, ease: 'back.out(1.8)' });
    log.scrollTop = log.scrollHeight; return m;
  }
  function actions(list) {
    if (!list?.length) return;
    const row = document.createElement('div'); row.className = 'pd-acts';
    list.forEach(([label, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = fn; row.appendChild(b); });
    log.appendChild(row); if (G && !reduce) G.from(row.children, { y: 8, opacity: 0, duration: 0.3, stagger: 0.05 });
    log.scrollTop = log.scrollHeight;
  }
  let busy = false; const queue = [];
  const idle = () => { busy = false; const n = queue.shift(); if (n) answer(n); };
  function say(res) {
    busy = true;
    const typing = document.createElement('div'); typing.className = 'pd-msg';
    typing.innerHTML = `<div class="av">${pigeon()}</div><div class="pd-bub pd-typing"><span></span><span></span><span></span></div>`;
    log.appendChild(typing); log.scrollTop = log.scrollHeight;
    setTimeout(() => {
      typing.remove();
      const m = bubble('bot', ''), el = m.querySelector('.pd-bub'), full = res.t;
      if (reduce) { el.textContent = full; actions(res.a); idle(); return; }
      const t0 = performance.now(), cps = Math.max(110, full.length / 1.1);
      const iv = setInterval(() => { const i = Math.round((performance.now() - t0) / 1000 * cps); el.textContent = full.slice(0, i); log.scrollTop = log.scrollHeight; if (i >= full.length) { clearInterval(iv); el.textContent = full; actions(res.a); idle(); } }, 16);
    }, reduce ? 50 : 450 + Math.random() * 350);
  }
  function answer(q) { if (busy) { if (!queue.includes(q)) queue.push(q); return; } bubble('me', q); say(brain(q)); }
  function greet() { say({ t: `Coo! 👋 I'm Pidge, ${first}'s New York pigeon.\nAsk me about the projects, the Amazon internship, CUDA kernels, research — or I can carry a note to ${first}'s inbox.`, a: [['🏆 Coolest project?', () => answer('What is the coolest project?')], ['💼 Hiring?', () => answer('Is Bhanuja open to roles?')], ['💌 Send a note', () => tab('note')]] }); }
  const quick = ['☁️ Amazon work', '🗂 Projects', '⚡ Fastest thing built?', '🧰 Know Redis?', '🔬 Research', '🎓 Education', '😂 Tell a joke', '💌 Contact'];
  chips.innerHTML = quick.map(q => `<button type="button">${q}</button>`).join('');
  chips.querySelectorAll('button').forEach(b => b.onclick = () => answer(b.textContent.replace(/^\S+\s/, '')));
  $('.pd-form').onsubmit = e => { e.preventDefault(); const q = input.value.trim(); if (!q) return; input.value = ''; answer(q); };

  // ---------- note by pigeon ----------
  const moods = [['👋', 'Just saying hi'], ['💼', 'Job opportunity'], ['🤝', "Let's build"], ['☕', 'Coffee chat'], ['🐛', 'Found a bug'], ['🍕', 'Pizza take']];
  let mood = moods[0];
  const moodBox = $('.pd-moods');
  moodBox.innerHTML = moods.map(([e, l], i) => `<button type="button" class="${i ? '' : 'on'}" data-i="${i}"><i>${e}</i>${l}</button>`).join('');
  moodBox.querySelectorAll('button').forEach(b => b.onclick = () => {
    mood = moods[+b.dataset.i]; moodBox.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    if (G && !reduce) G.fromTo(b.querySelector('i'), { scale: 0.6, rotate: -20 }, { scale: 1, rotate: 0, duration: 0.5, ease: 'elastic.out(1.2,0.4)' });
  });
  function copyEmail() {
    navigator.clipboard?.writeText(D.contact.email);
    const b = $('.pd-copy'); const old = b.textContent; b.textContent = '✅ copied!'; setTimeout(() => b.textContent = old, 1500);
  }
  $('.pd-copy').onclick = copyEmail;
  $('.pd-go').onclick = () => {
    const name = $('#pd-n').value.trim(), msg = $('#pd-m').value.trim();
    if (!msg) { const t = $('#pd-m'); t.focus(); if (G) G.fromTo(t, { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.4,0.3)' }); t.placeholder = 'Pidge needs at least one word to carry 🙏'; return; }
    const subject = `${mood[0]} ${mood[1]} — via your portfolio pigeon${name ? ' (from ' + name + ')' : ''}`;
    const body = `${msg}\n\n— ${name || 'a friendly visitor'}\n\n(sent by Pidge 🐦 from your portfolio)`;
    const href = `mailto:${D.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const fly = $('.pd-fly'), step = $('.pd-step'), done = $('.pd-done');
    const finish = () => { location.href = href; step.style.display = 'none'; done.style.display = 'flex'; if (G && !reduce) G.from(done.children, { y: 16, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(2)' }); };
    if (!G || reduce) return finish();
    G.timeline({ onComplete: finish })
      .set(fly, { autoAlpha: 1, xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 0.4, rotate: 0 })
      .to(step, { opacity: 0.15, duration: 0.3 }, 0)
      .to(fly, { scale: 1, duration: 0.45, ease: 'back.out(2)' }, 0)
      .to(fly, { y: -14, duration: 0.12, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.45)
      .to(fly, { x: 260, y: -320, rotate: -18, scale: 0.6, duration: 0.9, ease: 'power2.in' }, 0.95)
      .set(fly, { autoAlpha: 0 });
  };
  $('.pd-again').onclick = () => { $('.pd-done').style.display = 'none'; const s = $('.pd-step'); s.style.display = ''; s.style.opacity = 1; $('#pd-m').value = ''; };

  if (location.hash === '#pidge') setTimeout(show, 600);
  if (location.hash === '#note') setTimeout(() => { show(); tab('note'); }, 600);
  window.Pidge = { open: show, close: hide, note() { show(); tab('note'); }, ask(q) { show(); answer(q); } };
})();
