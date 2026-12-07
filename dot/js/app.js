(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- header ---------- */
  const top = $('.top');
  const navLinks = $$('.nav a');
  const onScrollHead = () => top.classList.toggle('scrolled', scrollY > 8);
  onScrollHead();
  const secObs = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('cur', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach((a) => { const t = $(a.getAttribute('href')); if (t) secObs.observe(t); });

  /* ---------- scroll reveals (observer + sweep for fast jumps) ---------- */
  const rv = $$('.rv');
  const show = (el) => el.classList.add('is');
  const rvObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); rvObs.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rv.forEach((el) => rvObs.observe(el));
  const sweep = () => { const h = innerHeight * 0.95; rv.forEach((el) => { if (!el.classList.contains('is') && el.getBoundingClientRect().top < h) show(el); }); };

  /* ---------- hero: one field of dots that redraws itself ---------- */
  const stage = $('.stage');
  const cv = $('#dots');
  const ctx = cv.getContext('2d');
  const COLS = 46, ROWS = 42, K = 6;
  const INK = '#131311', ACC = '#FF4B26';

  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const g = (v) => `rgb(${v},${v},${v})`;
  const RED = 'rgb(255,0,0)';
  const shapes = [
    // a website
    (c) => {
      c.strokeStyle = g(255); c.lineWidth = 2.3; rr(c, 6, 7, 88, 78, 4); c.stroke();
      c.fillStyle = g(255); c.fillRect(6, 16.5, 88, 2.3);
      c.fillStyle = g(150);
      [11.5, 16, 20.5].forEach((x) => { c.beginPath(); c.arc(x, 12, 1.3, 0, 7); c.fill(); });
      c.fillStyle = g(255); c.fillRect(12, 24, 9, 2.6);
      c.fillStyle = g(120); c.fillRect(62, 24.2, 6, 2.2); c.fillRect(71, 24.2, 6, 2.2); c.fillRect(80, 24.2, 8, 2.2);
      c.fillStyle = g(255); c.fillRect(12, 34, 35, 5); c.fillRect(12, 42.5, 27, 5);
      c.fillStyle = g(120); c.fillRect(12, 53, 31, 2.2); c.fillRect(12, 57.5, 24, 2.2);
      c.fillStyle = RED; rr(c, 12, 65.5, 19, 8.6, 4.3); c.fill();
      const gr = c.createRadialGradient(64, 42, 2, 71, 54, 30);
      gr.addColorStop(0, g(255)); gr.addColorStop(1, g(60));
      c.fillStyle = gr; rr(c, 53, 32, 35, 45, 2); c.fill();
    },
    // a brand
    (c) => {
      c.strokeStyle = g(255); c.lineWidth = 6.5; c.beginPath(); c.arc(31, 36, 19, 0, 7); c.stroke();
      c.fillStyle = RED; c.beginPath(); c.arc(31, 36, 7.5, 0, 7); c.fill();
      c.fillStyle = g(255); c.font = '500 33px "Instrument Sans", system-ui, sans-serif'; c.textBaseline = 'alphabetic'; c.fillText('Aa', 58, 45);
      c.fillStyle = g(120); c.fillRect(59, 51.5, 30, 2.2); c.fillRect(59, 56, 20, 2.2);
      [255, 0, 190, 130, 80].forEach((v, i) => { c.fillStyle = v ? g(v) : RED; c.beginPath(); c.arc(15 + i * 17.5, 76, 6.6, 0, 7); c.fill(); });
    },
    // an ad: one film, two stills
    (c) => {
      c.fillStyle = g(62); rr(c, 34, 6, 32, 80, 5); c.fill();
      c.strokeStyle = g(255); c.lineWidth = 2.4; rr(c, 34, 6, 32, 80, 5); c.stroke();
      c.fillStyle = RED; c.beginPath(); c.moveTo(44.5, 34); c.lineTo(44.5, 54); c.lineTo(60, 44); c.closePath(); c.fill();
      c.fillStyle = g(255); c.fillRect(39, 77, 14, 2.2); c.fillStyle = g(120); c.fillRect(53, 77, 8, 2.2);
      c.strokeStyle = g(200); c.lineWidth = 2.2; rr(c, 7, 27, 20, 25, 2.5); c.stroke();
      c.fillStyle = g(220); c.beginPath(); c.arc(13, 34, 2.6, 0, 7); c.fill();
      c.fillStyle = g(150); c.beginPath(); c.moveTo(8.5, 50.5); c.lineTo(17, 39); c.lineTo(25.5, 50.5); c.closePath(); c.fill();
      rr(c, 73, 40, 20, 20, 2.5); c.stroke();
      c.fillStyle = g(220); c.fillRect(77, 45, 12, 2.2); c.fillStyle = g(130); c.fillRect(77, 50, 9, 2.2); c.fillRect(77, 54.5, 6, 2.2);
      c.fillStyle = g(230);
      [[17, 13, 4], [84, 24, 3.4]].forEach(([x, y, s]) => { c.fillRect(x - s, y - 1.1, s * 2, 2.2); c.fillRect(x - 1.1, y - s, 2.2, s * 2); });
    },
    // a campaign: search, spend, results
    (c) => {
      c.strokeStyle = g(255); c.lineWidth = 2.3; rr(c, 8, 7, 84, 13, 6.5); c.stroke();
      c.lineWidth = 1.8; c.beginPath(); c.arc(16.5, 13, 2.6, 0, 7); c.stroke(); c.beginPath(); c.moveTo(18.6, 15.1); c.lineTo(21, 17.4); c.stroke();
      c.fillStyle = g(130); c.fillRect(26, 12.2, 32, 2.3);
      [[14, 16, 110], [30, 24, 140], [46, 33, 175], [62, 44, 215]].forEach(([x, h, v]) => { c.fillStyle = g(v); c.fillRect(x, 85 - h, 11, h); });
      c.fillStyle = RED; c.fillRect(78, 85 - 57, 11, 57);
      c.strokeStyle = g(255); c.lineWidth = 2.3; c.beginPath(); c.moveTo(11, 62); c.lineTo(27, 55); c.lineTo(43, 46); c.lineTo(59, 35); c.lineTo(72, 24); c.stroke();
    },
  ];

  const buildTargets = () => shapes.map((draw) => {
    const o = document.createElement('canvas');
    o.width = COLS * K; o.height = ROWS * K;
    const c = o.getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#000'; c.fillRect(0, 0, o.width, o.height);
    c.scale(o.width / 100, o.width / 100);
    draw(c);
    const d = c.getImageData(0, 0, o.width, o.height).data;
    const out = [];
    for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) {
      let r = 0, gg = 0;
      for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const p = ((y * K + j) * o.width + x * K + i) * 4; r += d[p]; gg += d[p + 1]; }
      r /= K * K * 255; gg /= K * K * 255;
      const acc = r - gg > 0.2;
      const b = acc ? r : Math.max(r, gg);
      if (b > 0.14) out.push({ x: (x + 0.5) / COLS, y: (y + 0.5) / ROWS, s: 0.3 + 0.7 * b, a: acc ? 1 : 0 });
    }
    return out;
  });

  let targets = [], parts = [], W = 0, H = 0, cell = 0, dpr = 1, shape = 0, frames = 0, raf = 0, visible = true;
  const ptr = { x: -999, y: -999, on: false };

  const setForm = (i, instant) => {
    shape = i;
    const t = targets[i];
    parts.forEach((p, n) => {
      const q = t[n];
      if (q) { p.tx = q.x; p.ty = q.y; p.ts = q.s; p.ta = q.a; } else { p.ts = 0; }
      p.wait = instant ? 0 : Math.round((n / parts.length) * 22);
      if (instant) { p.x = p.tx; p.y = p.ty; p.s = p.ts; p.a = p.ta; }
    });
    kick(240);
  };

  const size = () => {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cell = W / COLS;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    kick(4);
  };

  const tick = () => {
    raf = 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(19,19,17,.13)';
    const b = Math.max(1, cell * 0.09);
    for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) ctx.fillRect((x + 0.5) * cell - b / 2, (y + 0.5) * (H / ROWS) - b / 2, b, b);
    const R = Math.max(70, W * 0.17), maxR = cell * 0.43;
    for (let pass = 0; pass < 2; pass++) {
      ctx.fillStyle = pass ? ACC : INK;
      ctx.beginPath();
      for (const p of parts) {
        if (pass === 0) {
          if (p.wait > 0) p.wait--; else {
            p.x += (p.tx - p.x) * p.k; p.y += (p.ty - p.y) * p.k; p.s += (p.ts - p.s) * 0.12; p.a += (p.ta - p.a) * 0.1;
          }
          let ox = 0, oy = 0;
          if (ptr.on) {
            const dx = p.x * W - ptr.x, dy = p.y * H - ptr.y, d = Math.hypot(dx, dy);
            if (d < R && d > 0.01) { const f = (1 - d / R) ** 2 * 26; ox = (dx / d) * f; oy = (dy / d) * f; }
          }
          p.ox += (ox - p.ox) * 0.18; p.oy += (oy - p.oy) * 0.18;
        }
        if ((p.a > 0.5 ? 1 : 0) !== pass || p.s < 0.03) continue;
        const px = p.x * W + p.ox, py = p.y * H + p.oy;
        ctx.moveTo(px + maxR * p.s, py);
        ctx.arc(px, py, maxR * p.s, 0, 6.2832);
      }
      ctx.fill();
    }
    if (--frames > 0 && visible) raf = requestAnimationFrame(tick);
  };
  const kick = (n) => { frames = Math.max(frames, n); if (!raf && visible) raf = requestAnimationFrame(tick); };

  const tabs = $$('.stage-tabs button');
  let cycle = 0;
  const pick = (i, user) => {
    tabs.forEach((t, n) => t.setAttribute('aria-selected', n === i));
    setForm(i, reduce);
    clearInterval(cycle);
    if (user || reduce) stage.classList.add('hold');
    else cycle = setInterval(() => pick((shape + 1) % shapes.length), 5500);
  };

  const startDots = () => {
    targets = buildTargets();
    const M = Math.max(...targets.map((t) => t.length));
    parts = Array.from({ length: M }, () => ({ x: 0.5, y: 0.5, s: 0, a: 0, tx: 0.5, ty: 0.5, ts: 0, ta: 0, ox: 0, oy: 0, wait: 0, k: 0.07 + Math.random() * 0.06 }));
    size();
    pick(0);
    tabs.forEach((t, i) => t.addEventListener('click', () => pick(i, true)));
    cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true; kick(90); });
    cv.addEventListener('pointerleave', () => { ptr.on = false; kick(60); });
    new ResizeObserver(size).observe(cv);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick(4);
      if (!visible) clearInterval(cycle);
      else if (!stage.classList.contains('hold')) { clearInterval(cycle); cycle = setInterval(() => pick((shape + 1) % shapes.length), 5500); }
    }).observe(cv);
  };
  // the "Aa" in the brand drawing wants the real font
  (document.fonts && document.fonts.load ? document.fonts.load('500 33px "Instrument Sans"').catch(() => {}) : Promise.resolve()).then(startDots);

  /* ---------- templates ---------- */
  const TPL = {
    olea: { url: 'olea-restaurant.com', sw: ['#2F5D46', '#A4472C', '#1F2A44'] },
    casa: { url: 'casanorte-stays.com', sw: ['#1F4E79', '#B5562B', '#2E6B5E'] },
    glow: { url: 'glowdept.shop', sw: ['#C2456B', '#2B1D1A', '#8A6A3B'] },
    still: { url: 'still-studio.com', sw: ['#E9B872', '#9FD3C7', '#F28B66'] },
  };
  const frame = $('#frame'), viewport = $('#viewport'), swBox = $('#swatches'), urlEl = $('#url');
  const tplTabs = $$('.tpl-list button'), sites = $$('.site'), devBtns = $$('#device button');
  const chosen = {};
  let curT = 'olea';

  const zoom = () => { viewport.style.setProperty('--z', viewport.clientWidth / (frame.dataset.device === 'phone' ? 390 : 1200)); };
  const bump = () => { frame.classList.remove('swap'); void frame.offsetWidth; frame.classList.add('swap'); };
  const paintSw = () => {
    swBox.innerHTML = '';
    TPL[curT].sw.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.style.setProperty('--c', c); b.setAttribute('aria-label', 'Colour ' + (i + 1));
      b.setAttribute('aria-pressed', (chosen[curT] || 0) === i);
      b.addEventListener('click', () => { chosen[curT] = i; $(`.site[data-t="${curT}"]`).style.setProperty('--ta', c); paintSw(); });
      swBox.appendChild(b);
    });
  };
  const pickT = (t) => {
    curT = t;
    tplTabs.forEach((b) => b.setAttribute('aria-selected', b.dataset.t === t));
    sites.forEach((s) => s.classList.toggle('on', s.dataset.t === t));
    urlEl.textContent = TPL[t].url;
    viewport.scrollTop = 0;
    paintSw(); bump();
  };
  const pickD = (d) => {
    frame.dataset.device = d;
    devBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.d === d));
    viewport.scrollTop = 0;
    zoom(); bump();
  };
  tplTabs.forEach((b) => b.addEventListener('click', () => pickT(b.dataset.t)));
  devBtns.forEach((b) => b.addEventListener('click', () => pickD(b.dataset.d)));
  new ResizeObserver(zoom).observe(viewport);
  paintSw();
  if (innerWidth < 760) pickD('phone'); else zoom();

  /* ---------- ai ads: formats + play only while on screen ---------- */
  const reel = $('#reel'), vids = $$('video', reel), fmtBtns = $$('.fmt button');
  fmtBtns.forEach((b) => b.addEventListener('click', () => {
    fmtBtns.forEach((x) => x.setAttribute('aria-pressed', x === b));
    reel.style.setProperty('--r', b.dataset.r);
    reel.dataset.r = b.dataset.r;
  }));
  new IntersectionObserver(([e]) => {
    vids.forEach((v) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        if (!reduce) { const p = v.play(); if (p) p.catch(() => {}); }
      } else v.pause();
    });
  }, { rootMargin: '200px 0px' }).observe(reel);

  /* ---------- meta / google placements ---------- */
  const phone = $('#phone'), platBtns = $$('#plat button'), typed = $('#typed');
  const QUERY = 'coffee delivery near me';
  let typeT = 0, platT = 0;
  const pickP = (p, user) => {
    phone.dataset.p = p;
    platBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.p === p));
    clearInterval(typeT);
    if (p === 'google') {
      if (reduce) { typed.textContent = QUERY; return; }
      let n = 0; typed.textContent = '';
      typeT = setInterval(() => { typed.textContent = QUERY.slice(0, ++n); if (n >= QUERY.length) clearInterval(typeT); }, 55);
    }
    if (user) clearInterval(platT);
  };
  platBtns.forEach((b) => b.addEventListener('click', () => pickP(b.dataset.p, true)));
  let platUser = false;
  platBtns.forEach((b) => b.addEventListener('click', () => { platUser = true; }));
  new IntersectionObserver(([e]) => {
    clearInterval(platT);
    if (e.isIntersecting && !platUser && !reduce) platT = setInterval(() => pickP(phone.dataset.p === 'meta' ? 'google' : 'meta'), 5200);
  }, { threshold: 0.4 }).observe(phone);

  /* ---------- process: the dot walks the line ---------- */
  const steps = $('#steps');
  const walk = () => {
    const r = steps.getBoundingClientRect(), vh = innerHeight;
    const p = innerWidth <= 760 ? (vh * 0.62 - r.top) / r.height : (vh * 0.82 - r.top) / (vh * 0.5);
    steps.style.setProperty('--p', clamp(p).toFixed(4));
  };

  let sT = 0, sRaf = 0;
  addEventListener('scroll', () => {
    if (!sRaf) sRaf = requestAnimationFrame(() => { sRaf = 0; onScrollHead(); walk(); });
    clearTimeout(sT); sT = setTimeout(sweep, 120);
  }, { passive: true });
  addEventListener('resize', walk);
  walk(); sweep();

  /* ---------- enquiry form: three steps, then the visitor's own mail app ---------- */
  const TO = 'Dotdot@gmail.com';
  const form = $('#form'), fsteps = $$('.step', form), prog = $$('.form-prog i', form);
  const errs = $$('.err', form);
  let cur = 0;
  const go = (n) => {
    cur = n;
    fsteps.forEach((s, i) => s.classList.toggle('on', i === n));
    prog.forEach((d, i) => { d.classList.toggle('on', i <= n || n === 3); d.classList.toggle('cur', i === n); });
    const f = $('input:not([type=checkbox]),textarea', fsteps[n]);
    if (f && matchMedia('(hover:hover)').matches) f.focus({ preventScroll: true });
  };
  const needs = () => $$('#needs input:checked').map((i) => i.value);
  const val = (id) => $(id).value.trim();
  const check = (n) => {
    let m = '';
    if (n === 0 && !needs().length) m = 'Pick at least one.';
    if (n === 1 && !val('#f-biz')) m = 'Add the business name.';
    if (n === 2) {
      if (!val('#f-name')) m = 'Add your name.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('#f-email'))) m = 'That email address does not look right.';
    }
    errs[n].textContent = m;
    return !m;
  };
  $$('[data-next]', form).forEach((b) => b.addEventListener('click', () => { if (check(cur)) go(cur + 1); }));
  $$('[data-back]', form).forEach((b) => b.addEventListener('click', () => go(cur - 1)));
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && cur < 2) { e.preventDefault(); if (check(cur)) go(cur + 1); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!check(2)) return;
    const subject = `New project: ${val('#f-biz')}`;
    const body = [
      `Needs: ${needs().join(', ')}`,
      `Business: ${val('#f-biz')}`,
      val('#f-msg') ? `Details: ${val('#f-msg')}` : '',
      `Name: ${val('#f-name')}`,
      `Email: ${val('#f-email')}`,
    ].filter(Boolean).join('\n');
    const q = (s) => encodeURIComponent(s);
    $('#gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${q(TO)}&su=${q(subject)}&body=${q(body)}`;
    $('#preview').textContent = `To: ${TO}\nSubject: ${subject}\n\n${body}`;
    go(3);
    location.href = `mailto:${TO}?subject=${q(subject)}&body=${q(body)}`;
  });
  $('#copy').addEventListener('click', async (e) => {
    const b = e.currentTarget, text = $('#preview').textContent;
    try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
    catch { const r = document.createRange(); r.selectNodeContents($('#preview')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, now copy'; }
  });
  go(0);
  document.activeElement && document.activeElement.blur();
})();
