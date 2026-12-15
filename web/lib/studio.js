import { BRAND, STY, LEA, COL, LIN, HW, STI, STC, OPT, ADD, PAT, THREAD, SIZES, GUIDE, DEF, price, jsvg, swap, rescan, reduce, initReduce } from './jacket';
import { VARSITY_BUILDS, VARSITY_DEF } from './varsity';

// Imperative configurator engine, ported from the single-file prototype.
// api = { onChange(design), addToCart(design) }
// opts = { lockedStyle?: 'varsity', initial?: design, labTitle?: string }
// returns { load(design), toast(msg), destroy() }.
export function initStudio(api, opts = {}) {
  const lockedStyle = opts.lockedStyle || null;
  const labTitle = opts.labTitle || 'Custom leather studio';
  const baseDef = lockedStyle === 'varsity' ? VARSITY_DEF : DEF;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  window.$ = $;
  window.$$ = $$; // used by accordion inline handlers in panel markup
  initReduce();

  const offs = [];
  const on = (t, e, f) => {
    if (!t) return;
    t.addEventListener(e, f);
    offs.push(() => t.removeEventListener(e, f));
  };
  const direct = []; // onclick assignments to clear on destroy
  const setClick = (el, fn) => {
    if (!el) return;
    el.onclick = fn;
    direct.push(el);
  };

  // Remove leftover tab buttons from a previous mount (React Strict Mode).
  $$('#tabs button').forEach((b) => b.remove());

  let S = { ...structuredClone(baseDef), ...(opts.initial ? structuredClone(opts.initial) : {}) };
  if (lockedStyle) S.style = lockedStyle;
  let H = [JSON.stringify(S)];
  let hi = 0;
  let view = 'Front';
  let tab = 'STYLE';
  let styleCat = 'All';
  let acOpen = 'collar';
  let sideI = -1;
  let panelTok = 0;
  let moneyTok = 0;
  let shown = price(S).t;
  const fav = new Set();
  const jwi = $('#jwi');
  // Clear legacy global filter from older studio builds
  try { delete window.cat; } catch (e) { window.cat = undefined; }

  function fitVars() {
    if (!jwi) return;
    const m = S.measure ? S.mm : null;
    let sx = 1;
    sx *= { Slim: 0.95, Regular: 1, Relaxed: 1.06 }[S.fit] || 1;
    sx *= { Men: 1, Women: 0.92, Unisex: 1 }[S.gender || 'Unisex'] || 1;
    let sy = { Men: 1, Women: 0.97, Unisex: 1 }[S.gender || 'Unisex'] || 1;
    if (m) {
      sx *= 1 + (m.chest - 40) / 200 + (m.shoulder - 18) / 300;
      sy *= 1 + (m.length - 27) / 120 + (m.sleeve - 25) / 300;
    }
    // Thickness: slight X scale cue (0.8–1.4 mm → ~0.98–1.04)
    const th = Number(S.thick) || 1.1;
    sx *= 0.98 + ((th - 0.8) / 0.6) * 0.06;
    jwi.style.setProperty('--build', sx.toFixed(3));
    jwi.style.transform = `scaleY(${sy.toFixed(3)})`;
  }

  function hv() {
    const hots = $('#hots');
    if (!hots) return;
    const L = STY[S.style].len;
    hots.style.display = view === 'Front' ? '' : 'none';
    $$('#hots .hot').forEach((e, i) => {
      const q = HOT[i];
      let y = q[3];
      if (i === 1) y = (L / 2 + 90) / 6;
      if (i === 2) y = (L - 75) / 6;
      if (i === 3) y = (L - 14) / 6;
      e.style.left = q[2] + '%';
      e.style.top = y + '%';
      e.dataset.t = q[0] + ' · ' + S[q[1]];
    });
  }

  function draw(wipe) {
    if (!jwi) return;
    const h = jsvg(S, { back: view === 'Back' });
    fitVars();
    if (wipe) swap(jwi, h);
    else {
      const l = jwi.querySelector('.ly:last-child');
      if (!l) {
        swap(jwi, h);
      } else {
        l.innerHTML = h;
        rescan(jwi);
      }
    }
    const v = { Front: 'none', Back: 'none', Detail: 'translateY(250px) scale(1.7)' }[view];
    const jw = $('#jw');
    if (jw) jw.style.transform = v;
    hv();
  }

  function money() {
    const p = price(S);
    const t = $('#tot');
    const b = $('#brk');
    if (b) b.innerHTML = `Base $${p.b} · Leather ${p.l >= 0 ? '+' : '−'}$${Math.abs(p.l)} · Extras +$${p.x}`;
    if (!t) {
      shown = p.t;
      return;
    }
    const my = ++moneyTok;
    const from = shown;
    const to = p.t;
    const t0 = performance.now();
    (function step(now) {
      if (my !== moneyTok) return; // superseded by a newer price update
      const k = Math.min(1, (now - t0) / 400);
      t.textContent = '$ ' + Math.round(from + (to - from) * k);
      if (k < 1) requestAnimationFrame(step);
      else shown = to;
    })(t0);
  }

  function toast(m) {
    const tm = $('#tm');
    const el = $('#toast');
    if (!tm || !el) return;
    tm.textContent = m;
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove('show'), 1800);
  }

  function upd() {
    const u = $('#undo');
    const r = $('#redo');
    if (u) u.disabled = hi === 0;
    if (r) r.disabled = hi === H.length - 1;
    api.onChange(structuredClone(S));
  }

  const WIPE = ['style', 'color', 'leatherType', 'finish'];

  function set(p, msg, commit = true) {
    if (p.collar || p.zipper || p.pockets || p.cuffs) {
      acOpen = Object.keys(p).find((k) => OPT[k]) || acOpen;
    }
    if (lockedStyle) p = { ...p, style: lockedStyle };
    const w = Object.keys(p).some((k) => WIPE.includes(k) && p[k] !== S[k]);
    Object.assign(S, p);
    if (lockedStyle) S.style = lockedStyle;
    if (commit) {
      H = H.slice(0, hi + 1);
      H.push(JSON.stringify(S));
      hi++;
    }
    draw(w);
    money();
    upd();
    if (msg) toast(msg);
    if (commit) renderPanel(true);
  }

  function restore(i) {
    hi = i;
    S = JSON.parse(H[i]);
    draw(true);
    money();
    upd();
    renderPanel(true);
  }

  setClick($('#undo'), () => hi > 0 && restore(hi - 1));
  setClick($('#redo'), () => hi < H.length - 1 && restore(hi + 1));
  setClick($('#reset'), () => {
    acOpen = 'collar';
    styleCat = 'All';
    const fresh = structuredClone(baseDef);
    if (lockedStyle) fresh.style = lockedStyle;
    set(fresh, 'Reset to default');
  });
  on(window, 'keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      e.shiftKey ? $('#redo')?.click() : $('#undo')?.click();
    }
  });
  setClick($('#view'), () => {
    view = { Front: 'Back', Back: 'Detail', Detail: 'Front' }[view];
    const btn = $('#view');
    if (btn) btn.textContent = 'View: ' + view;
    draw(true);
  });
  setClick($('#rnd'), () => {
    const c = Object.entries(COL);
    const r = c[(Math.random() * c.length) | 0];
    const l = Object.keys(LEA);
    const patch = {
      colorName: r[0],
      color: r[1],
      custom: 0,
      leatherType: l[(Math.random() * l.length) | 0],
    };
    if (lockedStyle) {
      patch.style = lockedStyle;
      const build = VARSITY_BUILDS[(Math.random() * VARSITY_BUILDS.length) | 0];
      patch.leatherType = build.leatherType;
      patch.collar = build.collar;
    } else {
      patch.style = Object.keys(STY)[(Math.random() * Object.keys(STY).length) | 0];
    }
    set(patch, 'Randomized');
  });

  // Lighting: toggle classes instead of wiping className (preserves other classes).
  $$('#light .c').forEach((b) => {
    setClick(b, () => {
      $$('#light .c').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      const stage = $('#stage');
      if (!stage) return;
      stage.classList.remove('daylight', 'warm');
      const mode = b.dataset.l;
      if (mode) stage.classList.add(mode);
      S.lighting = mode || '';
    });
  });

  const TABS = ['STYLE', 'LEATHER', 'COLOUR', 'DETAILS', 'SIZE'];
  TABS.forEach((name) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.onclick = () => {
      tab = name;
      renderPanel(true);
    };
    $('#tabs')?.appendChild(b);
  });

  function pill() {
    sideSync();
    const b = $$('#tabs button')[TABS.indexOf(tab)];
    const p = $('#pill');
    if (!b || !p) return;
    p.style.left = b.offsetLeft + 'px';
    p.style.width = b.offsetWidth + 'px';
  }

  const ch = (k, v, label, onState) =>
    `<button type="button" class="c${onState ? ' on' : ''}" data-k="${k}" data-v="${v}">${label}</button>`;
  const sw = (k, v, c, title, onState) =>
    `<button type="button" class="sw${onState ? ' on' : ''}" title="${title}" style="background:${c}" data-k="${k}" data-v="${v}" data-c="${c}"></button>`;
  const ac = (k) =>
    `<div class="ac${acOpen === k ? ' open' : ''}"><button type="button" data-ac="${k}">${k.toUpperCase()} · ${S[k]}</button><div><div><div class="chips">${OPT[k]
      .map((o) => ch(k, o, o + (ADD[o] ? ` (+${ADD[o]})` : ''), S[k] === o))
      .join('')}</div></div></div></div>`;

  function body() {
    if (tab === 'STYLE') {
      if (lockedStyle === 'varsity') {
        const active = VARSITY_BUILDS.find((b) => b.leatherType === S.leatherType && b.collar === S.collar);
        return `<h3>Varsity build <small>letterman</small></h3><p style="color:rgba(255,255,255,.65);font-size:12px;margin:0 0 12px;line-height:1.4">Pick a starting build, then refine leather, colours, patches, and size. Live price updates as you go — no fake discounts.</p><div class="grid" style="margin-top:4px">${VARSITY_BUILDS.map(
          (b) =>
            `<button type="button" class="card${active && active.id === b.id ? ' on' : ''}" data-build="${b.id}">${jsvg({
              ...S,
              style: 'varsity',
              leatherType: b.leatherType,
              collar: b.collar,
              monogram: '',
              patches: [],
            })}<span class="nm">${b.n}</span></button>`,
        ).join('')}</div><p style="color:rgba(255,255,255,.55);font-size:11px;margin:10px 0 0">${active?.blurb || 'Refine any option below — build highlight follows leather + collar.'}</p>${['collar', 'zipper', 'pockets', 'cuffs'].map(ac).join('')}`;
      }
      const cats = ['All', 'Biker', 'Bomber', 'Racer', 'Trucker', 'Varsity', 'Shearling(long)'];
      return `<h3>Style <small>6 styles</small></h3><div class="chips">${cats
        .map((c) => `<button type="button" class="c${styleCat === c ? ' on' : ''}" data-cat="${c}">${c}</button>`)
        .join('')}</div><div class="grid" style="margin-top:12px">${Object.entries(STY)
        .filter(([, v]) => styleCat === 'All' || v.cat === styleCat)
        .map(
          ([k, v]) =>
            `<button type="button" class="card${S.style === k ? ' on' : ''}" data-k="style" data-v="${k}">${jsvg({
              ...S,
              style: k,
              monogram: '',
              patches: [],
              color: S.color,
            })}<span class="nm">${v.n} · $${v.p}${fav.has(k) ? ' ♥' : ''}</span></button>`,
        )
        .join('')}</div>${['collar', 'zipper', 'pockets', 'cuffs'].map(ac).join('')}`;
    }
    if (tab === 'LEATHER') {
      const th = Number(S.thick) || 1.1;
      return `<h3>Leather <small>${LEA[S.leatherType][0]}</small></h3><div class="grid g3">${Object.entries(LEA)
        .map(
          ([k, v]) =>
            `<button type="button" class="card lt${S.leatherType === k ? ' on' : ''}" data-k="leatherType" data-v="${k}"><i style="background:${v[3]};filter:contrast(1.4)"></i><b>${v[0]}</b><small>${v[2]}</small><em>${v[1] >= 0 ? '+' : '−'}$${Math.abs(v[1])}</em></button>`,
        )
        .join('')}</div><h4>Finish</h4><div class="chips">${['Matte', 'Glossy', 'Distressed', 'Vintage']
        .map((f) => ch('finish', f, f + (f === 'Distressed' ? ' (+20)' : ''), S.finish === f))
        .join('')}</div><h4>Thickness <span id="thv" style="float:right">${th.toFixed(1)} mm</span></h4><input type="range" min=".8" max="1.4" step=".1" value="${th}" id="thick">`;
    }
    if (tab === 'COLOUR') {
      return `<h3>Colour <small>${S.colorName}</small></h3><h4>Leather colour</h4><div class="chips">${Object.entries(COL)
        .map(([n, c]) => sw('colorName', n, c, n, S.colorName === n))
        .join('')}<label class="c" style="display:flex;gap:8px;align-items:center${S.custom ? ';box-shadow:var(--glow)' : ''}">Custom (+$15)<input type="color" id="cc" value="${S.color}"></label></div><h4>Lining</h4><div class="chips">${Object.entries(LIN)
        .map(([n, c]) => sw('lining', n, c, n, S.lining === n))
        .join('')}</div><h4>Stitching</h4><div class="chips">${STI.map((x) => ch('stitch', x, x, S.stitch === x)).join('')}</div><h4>Hardware</h4><div class="chips">${Object.entries(HW)
        .map(
          ([n, c]) =>
            ch(
              'hardware',
              n,
              `<i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c};margin-right:6px"></i>${n}`,
              S.hardware === n,
            ),
        )
        .join('')}</div>`;
    }
    if (tab === 'DETAILS') {
      return `<h3>Details <small>Monogram +$25</small></h3><input type="text" id="mono" maxlength="12" placeholder="Monogram (max 12)" value="${S.monogram.replace(/"/g, '&quot;')}"><h4>Position</h4><div class="chips">${['Left chest', 'Back', 'Sleeve']
        .map((x) => ch('mpos', x, x, S.mpos === x))
        .join('')}</div><h4>Font</h4><div class="chips">${['Script', 'Block', 'Serif']
        .map((x) => ch('mfont', x, x, S.mfont === x))
        .join('')}</div><h4>Thread</h4><div class="chips">${THREAD.map((c) => sw('mcol', c, c, c, S.mcol === c)).join('')}</div><h4>Patches (+$10 each)</h4><div class="chips">${Object.keys(PAT)
        .map((x) => `<button type="button" class="c${S.patches.includes(x) ? ' on' : ''}" data-patch="${x}">${PAT[x]} ${x}</button>`)
        .join('')}</div><h4>Fit</h4><div class="chips">${['Slim', 'Regular', 'Relaxed'].map((x) => ch('fit', x, x, S.fit === x)).join('')}</div>`;
    }
    const mm = S.mm;
    const sl = [
      ['chest', 34, 54],
      ['waist', 28, 48],
      ['shoulder', 15, 22],
      ['sleeve', 23, 27],
      ['length', 22, 32],
    ];
    return `<h3>Size <small>${S.size} · ${S.gender || 'Unisex'}</small></h3><h4>Fit for</h4><div class="chips">${['Men', 'Women', 'Unisex']
      .map((x) => ch('gender', x, x, (S.gender || 'Unisex') === x))
      .join('')}</div><h4>Size</h4><div class="chips">${SIZES.map((x) => ch('size', x, x, S.size === x)).join('')}</div><table style="margin-top:12px"><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Length</th></tr>${SIZES.map(
      (x, i) =>
        `<tr><td>${x}</td>${GUIDE[i]
          .map((v, j) => `<td>${v + (S.gender === 'Women' ? [-2, -3, -1][j] : 0)}"</td>`)
          .join('')}</tr>`,
    ).join('')}</table><h4><label><input type="checkbox" id="mt" ${S.measure ? 'checked' : ''}> Made to measure (+$35)</label></h4>${
      S.measure
        ? sl
            .map(
              ([k, a, b]) =>
                `<div style="font-size:12px;color:var(--ink-2)">${k} <span id="v_${k}" style="float:right">${mm[k]} in</span></div><input type="range" min="${a}" max="${b}" value="${mm[k]}" data-m="${k}">`,
            )
            .join('')
        : ''
    }<h4>Size helper</h4><div style="display:flex;gap:8px"><input type="number" id="hh" placeholder="Height (cm)"><input type="number" id="ww" placeholder="Weight (kg)"></div><p id="rec" style="margin-top:8px;color:var(--acc)"></p>`;
  }

  function renderPanel(instant = true) {
    const pv = $('#pv');
    if (!pv) return;
    const my = ++panelTok;
    const go2 = () => {
      if (my !== panelTok) return;
      pv.innerHTML = body();
      pv.classList.remove('out');
      pill();
      $$('#tabs button').forEach((b, i) => {
        b.style.opacity = TABS[i] === tab ? 1 : 0.7;
      });
    };
    if (instant || reduce) go2();
    else {
      pv.classList.add('out');
      setTimeout(go2, 300);
    }
  }

  on($('#panel'), 'click', (e) => {
    const t = e.target.closest('button');
    if (!t || !$('#panel').contains(t)) return;

    // Accordion headers
    if (t.dataset.ac) {
      acOpen = acOpen === t.dataset.ac ? '' : t.dataset.ac;
      $$('#pv .ac').forEach((a) => a.classList.toggle('open', a.querySelector('button')?.dataset.ac === acOpen));
      return;
    }

    if (t.dataset.build) {
      const b = VARSITY_BUILDS.find((x) => x.id === t.dataset.build);
      if (b) set({ style: 'varsity', leatherType: b.leatherType, collar: b.collar }, 'Build: ' + b.n);
      return;
    }

    if (t.dataset.cat) {
      styleCat = t.dataset.cat;
      renderPanel(true);
      $$('#pv .grid .card').forEach((c, i) =>
        c.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], {
          duration: 500,
          delay: i * 45,
          fill: 'backwards',
        }),
      );
      return;
    }

    if (t.dataset.patch) {
      const p = t.dataset.patch;
      const a = S.patches.includes(p) ? S.patches.filter((x) => x !== p) : [...S.patches, p];
      set({ patches: a }, 'Patches: ' + (a.join(', ') || 'none'));
      return;
    }

    const k = t.dataset.k;
    if (!k) return;
    const v = t.dataset.v;
    if (k === 'colorName') {
      set({ colorName: v, color: t.dataset.c, custom: 0 }, 'Colour: ' + v);
      return;
    }
    if (k === 'style' && e.detail === 2) {
      fav.has(v) ? fav.delete(v) : fav.add(v);
      toast('Favourite: ' + STY[v].n);
      renderPanel(true);
      return;
    }
    const msg =
      {
        style: 'Style: ' + STY[v]?.n,
        leatherType: 'Leather: ' + (LEA[v] || [])[0],
      }[k] || k + ': ' + v;
    set({ [k]: v }, msg);
  });

  on($('#panel'), 'input', (e) => {
    const t = e.target;
    if (t.id === 'mono') {
      S.monogram = t.value.slice(0, 12);
      draw(false);
      money();
      upd();
      return;
    }
    if (t.id === 'thick') {
      S.thick = +t.value;
      const thv = $('#thv');
      if (thv) thv.textContent = (+t.value).toFixed(1) + ' mm';
      fitVars();
      return;
    }
    if (t.id === 'cc') {
      S.color = t.value;
      S.colorName = 'Custom';
      S.custom = 1;
      draw(true);
      money();
      upd();
      return;
    }
    if (t.dataset.m) {
      S.mm = { ...S.mm, [t.dataset.m]: +t.value };
      const lab = $('#v_' + t.dataset.m);
      if (lab) lab.textContent = t.value + ' in';
      fitVars();
      upd();
      return;
    }
    if (t.id === 'hh' || t.id === 'ww') {
      const h = +$('#hh')?.value;
      const w = +$('#ww')?.value;
      if (h && w) {
        const bmi = w / (h / 100) ** 2;
        const i = Math.round((h - 160) / 6 + (bmi - 22) / 3) + 2;
        const rec = $('#rec');
        if (rec) rec.textContent = 'Recommended size: ' + SIZES[Math.max(0, Math.min(6, i))];
      }
    }
  });

  on($('#panel'), 'change', (e) => {
    const t = e.target;
    if (t.id === 'mono') set({ monogram: t.value.slice(0, 12) }, t.value ? 'Monogram added' : 'Monogram cleared');
    if (t.id === 'cc') set({ color: t.value, colorName: 'Custom', custom: 1 }, 'Colour: Custom');
    if (t.id === 'thick') {
      H = H.slice(0, hi + 1);
      H.push(JSON.stringify(S));
      hi++;
      upd();
      toast('Thickness: ' + (+t.value).toFixed(1) + ' mm');
    }
    if (t.id === 'mt') set({ measure: t.checked ? 1 : 0 }, t.checked ? 'Made to measure' : 'Standard size');
    if (t.dataset.m) {
      H = H.slice(0, hi + 1);
      H.push(JSON.stringify(S));
      hi++;
      upd();
    }
  });

  // Studio backdrop
  (function () {
    let h =
      '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d99a8"/><stop offset="1" stop-color="#c9ccd0"/></linearGradient><linearGradient id="flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a50"/><stop offset="1" stop-color="#1a1a1d"/></linearGradient><linearGradient id="wl" x1="0" x2="1"><stop offset="0" stop-color="#2a2a2e"/><stop offset="1" stop-color="#3a3a40"/></linearGradient></defs><rect width="1600" height="900" fill="#2c2c31"/><rect x="230" y="40" width="1080" height="610" fill="url(#sky)"/>';
    let x = 240;
    let r = 7;
    while (x < 1300) {
      r = (r * 9301 + 49297) % 233280;
      const w = 30 + (r % 50);
      const hh = 60 + ((r >> 3) % 260);
      h += `<rect x="${x}" y="${600 - hh}" width="${w}" height="${hh + 50}" fill="rgba(60,72,90,${0.35 + (r % 40) / 100})"/>`;
      x += w + 4;
    }
    h += '<rect x="230" y="560" width="1080" height="90" fill="#7d8d9c" opacity=".6"/>';
    [230, 590, 1010, 1300].forEach((v) => {
      h += `<rect x="${v - 5}" y="30" width="10" height="630" fill="#1c1c1f"/>`;
    });
    h +=
      '<rect x="220" y="30" width="1100" height="12" fill="#1c1c1f"/><rect x="220" y="650" width="1100" height="14" fill="#1c1c1f"/><polygon points="0,650 1600,650 1600,900 0,900" fill="url(#flr)"/><polygon points="230,664 1310,664 1420,900 120,900" fill="rgba(190,200,215,.09)"/><rect width="225" height="650" fill="url(#wl)"/><rect x="1315" width="285" height="650" fill="url(#wl)"/>';
    const bg = $('#bg');
    if (bg) bg.innerHTML = h;
  })();

  const SIDE = [
    ['Gender', '☺', 'SIZE', 'Fit for', ''],
    ['Collar', '◠', 'STYLE', '', 'collar'],
    ['Zipper', '⌇', 'STYLE', '', 'zipper'],
    ['Pockets', '▭', 'STYLE', '', 'pockets'],
    ['Cuffs', '◌', 'STYLE', '', 'cuffs'],
    ['Hardware', '⛓', 'COLOUR', 'Hardware', ''],
    ['Lining', '≋', 'COLOUR', 'Lining', ''],
  ];

  const sideEl = $('#side');
  if (sideEl) {
    sideEl.innerHTML =
      '<span class="pill-on"></span>' +
      SIDE.map((q, i) => `<button type="button" data-i="${i}"><span>${q[1]}</span>${q[0]}</button>`).join('');
  }

  function sideSync() {
    // Prefer a side item that matches the current tab; for STYLE use the open accordion.
    let idx = SIDE.findIndex((q) => q[2] === tab && q[4] === acOpen);
    if (idx < 0) idx = SIDE.findIndex((q) => q[2] === tab);
    if (idx >= 0) sideI = idx;
    const bs = $$('#side button');
    const b = bs[sideI];
    bs.forEach((el, i) => el.classList.toggle('on', i === sideI));
    const pillOn = $('#side .pill-on');
    if (pillOn) {
      pillOn.style.cssText = b
        ? `left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px`
        : 'width:0;height:0';
    }
  }

  setClick(sideEl, (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    sideI = +b.dataset.i;
    const q = SIDE[sideI];
    tab = q[2];
    if (q[4]) acOpen = q[4];
    renderPanel(true);
    requestAnimationFrame(() => {
      if (q[3]) {
        [...$$('#pv h4')].find((x) => x.textContent.startsWith(q[3]))?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (q[4]) {
        $$('#pv .ac').forEach((a) => {
          const open = a.querySelector('button')?.dataset.ac === q[4];
          a.classList.toggle('open', open);
          if (open) a.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    });
  });

  const HOT = [
    ['Collar', 'collar', 50, 17, 'STYLE'],
    ['Zipper', 'zipper', 50, 50, 'STYLE'],
    ['Pockets', 'pockets', 36, 59, 'STYLE'],
    ['Cuffs', 'cuffs', 7, 72, 'STYLE'],
    ['Lining', 'lining', 42, 23, 'COLOUR'],
  ];
  const hots = $('#hots');
  if (hots) {
    hots.innerHTML = HOT.map((q, i) => `<button type="button" class="hot" data-i="${i}" aria-label="${q[0]}"></button>`).join('');
  }
  setClick(hots, (e) => {
    const b = e.target.closest('.hot');
    if (!b) return;
    const q = HOT[+b.dataset.i];
    tab = q[4];
    if (q[1] !== 'lining') acOpen = q[1];
    renderPanel(true);
    requestAnimationFrame(() => {
      if (q[1] === 'lining') {
        [...$$('#pv h4')].find((x) => x.textContent === 'Lining')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        $$('#pv .ac').forEach((a) => a.classList.toggle('open', a.querySelector('button')?.dataset.ac === q[1]));
      }
    });
  });

  const brandc = $('#brandc');
  if (brandc) {
    brandc.innerHTML = `<b class="logo">${BRAND}</b><small>${labTitle}</small><button type="button" id="brand-rnd" title="Randomize">⟳</button>`;
    setClick($('#brand-rnd'), () => $('#rnd')?.click());
  }

  let LIB = [];
  try {
    LIB = JSON.parse(localStorage.getItem('a7lib') || '[]');
    if (!Array.isArray(LIB)) LIB = [];
  } catch (e) {
    LIB = [];
  }

  function renderLib() {
    const lib = $('#lib');
    if (!lib) return;
    lib.innerHTML =
      '<small>Library</small>' +
      (LIB.map(
        (l, i) =>
          `<button type="button" class="slot" data-i="${i}" title="${STY[l.style]?.n || 'Design'} · ${l.colorName}">${jsvg(l)}</button>`,
      ).join('') || '<small>Saved designs appear here</small>');
  }

  setClick($('#lib'), (e) => {
    const b = e.target.closest('.slot');
    if (!b) return;
    const item = LIB[+b.dataset.i];
    if (!item || !STY[item.style]) return;
    S = { ...structuredClone(baseDef), ...structuredClone(item) };
    if (lockedStyle) S.style = lockedStyle;
    H = H.slice(0, hi + 1);
    H.push(JSON.stringify(S));
    hi++;
    draw(true);
    money();
    upd();
    renderPanel(true);
    toast('Loaded: ' + STY[S.style].n);
  });

  setClick($('#save'), () => {
    const sv = $('#save');
    if (sv) {
      sv.classList.remove('sh');
      void sv.offsetWidth;
      sv.classList.add('sh');
    }
    const jw = $('#jw');
    const lib = $('#lib');
    if (!jw || !lib) {
      LIB.push(structuredClone(S));
      try {
        localStorage.setItem('a7lib', JSON.stringify(LIB));
      } catch (e) {}
      renderLib();
      toast('Saved to library');
      return;
    }
    const r = jw.getBoundingClientRect();
    const t = lib.getBoundingClientRect();
    const f = document.createElement('div');
    f.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:98;pointer-events:none;transform-origin:0 0`;
    f.innerHTML = jsvg(S);
    if (f.firstChild) f.firstChild.style.cssText = 'width:100%;height:100%;overflow:visible';
    document.body.appendChild(f);
    const done = () => {
      f.remove();
      LIB.push(structuredClone(S));
      try {
        localStorage.setItem('a7lib', JSON.stringify(LIB));
      } catch (e) {}
      renderLib();
      toast('Saved to library');
    };
    if (reduce) return done();
    const anim = f.animate(
      [{ transform: 'none' }, { transform: `translate(${t.left + 90 - r.left}px,${t.top + 8 - r.top}px) scale(${48 / Math.max(r.width, 1)})` }],
      { duration: 800, easing: 'cubic-bezier(.6,0,.3,1)' },
    );
    anim.onfinish = done;
  });

  renderLib();
  setClick($('#add'), () => {
    api.addToCart(structuredClone(S));
    toast('Added to cart');
  });

  function scale() {
    const w = $('#wrap');
    const st = $('#stage');
    if (!w || !st) return;
    if (innerWidth < 900) {
      st.style.transform = '';
      w.style.height = '';
      return;
    }
    const s = Math.min(w.clientWidth / 1600, (innerHeight / 900) * 1.15);
    const off = Math.max(0, (w.clientWidth - 1600 * s) / 2);
    st.style.transform = `translateX(${off}px) scale(${s})`;
    w.style.height = 900 * s + 'px';
  }

  on(window, 'resize', () => {
    scale();
    pill();
  });

  // Restore lighting class from design if present
  if (S.lighting) {
    $('#stage')?.classList.add(S.lighting);
    $$('#light .c').forEach((b) => b.classList.toggle('on', (b.dataset.l || '') === S.lighting));
  }

  renderPanel(true);
  draw(true);
  money();
  upd();
  scale();
  if (document.fonts?.ready) document.fonts.ready.then(pill);
  else requestAnimationFrame(pill);

  return {
    load(d) {
      S = { ...structuredClone(baseDef), ...structuredClone(d) };
      if (lockedStyle) S.style = lockedStyle;
      H = [JSON.stringify(S)];
      hi = 0;
      acOpen = 'collar';
      styleCat = 'All';
      view = 'Front';
      const vb = $('#view');
      if (vb) vb.textContent = 'View: Front';
      draw(true);
      money();
      upd();
      renderPanel(true);
    },
    toast,
    destroy() {
      offs.forEach((f) => f());
      direct.forEach((el) => {
        el.onclick = null;
      });
      clearTimeout(toast.t);
      moneyTok++;
      panelTok++;
      if (window.$ === $) delete window.$;
      if (window.$$ === $$) delete window.$$;
    },
  };
}
