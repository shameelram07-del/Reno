/* Deck bench page: 3D, scroll build, wipe, cut plans, shopping, cushions, steps */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  $('heroTotal').textContent = Reno.money(BENCH.total);

  /* Main 3D viewer */
  const pick = $('pick');
  const m = BenchModel.mount($('m3d'), {
    night: true, view: 'front',
    onPick(u) {
      if (!u) { pick.textContent = 'Tap a part to see its size.'; return; }
      pick.innerHTML = '<b>' + esc(u.name) + '</b> · ' + esc(u.size);
    }
  });
  const toggle = (btn, on, a, b) => { btn.setAttribute('aria-pressed', on); btn.textContent = on ? a : b; };
  if (m) {
    $('bDoors').addEventListener('click', (e) => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; m.setDoors(on); toggle(e.currentTarget, on, 'Close the doors', 'Open the doors'); if (on) toggle($('bApart'), false, 'Put it back together', 'Pull it apart'); });
    $('bApart').addEventListener('click', (e) => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; m.setApart(on); toggle(e.currentTarget, on, 'Put it back together', 'Pull it apart'); if (on) toggle($('bDoors'), false, 'Close the doors', 'Open the doors'); });
    $('bTops').addEventListener('click', (e) => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; m.setTops(!on); toggle(e.currentTarget, on, 'Show cushions and tables', 'Hide cushions and tables'); });
    $('bNight').addEventListener('click', (e) => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; m.setNight(on); toggle(e.currentTarget, on, 'Night, LED on', 'Daytime'); });
    $('bReset').addEventListener('click', () => {
      m.reset(); m.setNight(true);
      toggle($('bDoors'), false, 'Close the doors', 'Open the doors'); toggle($('bApart'), false, 'Put it back together', 'Pull it apart');
      toggle($('bTops'), false, 'Show cushions and tables', 'Hide cushions and tables'); toggle($('bNight'), true, 'Night, LED on', 'Daytime');
    });
  } else document.querySelector('.tools').hidden = true;

  /* Scroll to build: the pinned model adds a layer per stop */
  const b = BenchModel.mount($('m3dBuild'), { controls: false, zoom: false, autoRotate: true, night: true, stage: 1, view: 'front' });
  const stops = document.querySelectorAll('.build .stop');
  const setStop = (el) => { stops.forEach((s) => s.classList.toggle('on', s === el)); if (b) b.setStage(+el.dataset.stage); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) setStop(e.target); }); }, { rootMargin: '-45% 0px -45% 0px' });
    stops.forEach((s) => io.observe(s));
  } else if (b) b.setStage(4);

  /* Plan to built wipe */
  $('wipeBuilt').innerHTML = benchSVG({ stage: 4, glow: true, uid: 'wb' });
  $('wipePlan').innerHTML = benchSVG({ stage: 4, plan: true, uid: 'wp' });
  const wipe = $('wipe'), range = $('wipeRange');
  const setW = (v) => { v = Math.max(0, Math.min(100, v)); wipe.style.setProperty('--w', v + '%'); range.value = Math.round(v); };
  range.addEventListener('input', () => setW(+range.value));
  let drag = false;
  const at = (e) => { const r = wipe.getBoundingClientRect(); setW((e.clientX - r.left) / r.width * 100); };
  wipe.addEventListener('pointerdown', (e) => { drag = true; wipe.setPointerCapture(e.pointerId); at(e); });
  wipe.addEventListener('pointermove', (e) => { if (drag || e.pointerType === 'mouse') at(e); });
  wipe.addEventListener('pointerup', () => { drag = false; });
  setW(50);

  /* Cut plans */
  const sheetSVG = (s, i) => `<svg viewBox="-20 -150 2440 1440" role="img" aria-label="${s.t} layout, car cuts at ${s.X} across and ${s.Y} down">
<defs><pattern id="h${i}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="40" stroke="currentColor" stroke-width="3" opacity=".3"/></pattern></defs>
<rect class="sb" x="0" y="0" width="2400" height="1200"/><rect x="0" y="0" width="2400" height="1200" fill="url(#h${i})" style="color:var(--mute)"/>
${s.p.map(([n, x, y, w, h]) => `<rect class="sp" x="${x}" y="${y}" width="${w}" height="${h}"/>` + (n ? `<text x="${x + w / 2}" y="${y + h / 2 - 6}" text-anchor="middle" font-size="70" font-weight="700">${n}</text><text class="dm" x="${x + w / 2}" y="${y + h / 2 + 62}" text-anchor="middle" font-size="54">${w} × ${h}</text>` : '')).join('')}
${s.l.map(([t, x, y, f]) => `<text class="halo" x="${x}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="700">${t}</text>`).join('')}
<rect class="zone" x="${s.Xz[0]}" y="0" width="${s.Xz[1] - s.Xz[0]}" height="1200"/>
<rect class="zone" x="0" y="${s.Yz[0]}" width="${s.X}" height="${s.Yz[1] - s.Yz[0]}"/>
<line class="cut" x1="${s.X}" y1="-40" x2="${s.X}" y2="1240"/><line class="cut" x1="-20" y1="${s.Y}" x2="${s.X}" y2="${s.Y}"/>
<text class="at" x="${s.X}" y="-70" text-anchor="middle" font-size="64" font-weight="700">Cut 1: ${s.X} (OK ${s.Xz[0]}–${s.Xz[1]})</text>
<text class="at halo" x="${s.X / 2}" y="${s.ly || s.Y - (s.Yz[1] - s.Y) - 14}" text-anchor="middle" font-size="58" font-weight="700">Cut 2: ${s.Y} (OK ${s.Yz[0]}–${s.Yz[1]})</text>
<text class="dm" x="0" y="1275" font-size="50">Measure from this corner ↖ top left. Sheet 2400 × 1200.</text>
</svg>`;
  $('sheets').innerHTML = BENCH.sheets.map((s, i) => `<figure class="sheet${i ? '' : ' on'}" id="sheet${i}" role="tabpanel" aria-labelledby="tab${i}" style="margin:0">
<h3 style="margin-bottom:14px">${s.t}: cut at ${s.X} across, then ${s.Y}</h3>${sheetSVG(s, i)}
<figcaption class="small" style="margin-top:10px">You carry: ${s.pieces}. Every piece is under 1675 × 800.</figcaption></figure>`).join('');
  const tabs = $('tabs');
  tabs.innerHTML = BENCH.sheets.map((s, i) => `<button class="btn sm" type="button" role="tab" id="tab${i}" aria-controls="sheet${i}" aria-selected="${!i}" aria-pressed="${!i}">${s.t}</button>`).join('');
  tabs.addEventListener('click', (e) => {
    const t = e.target.closest('[role=tab]'); if (!t) return;
    tabs.querySelectorAll('[role=tab]').forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.setAttribute('aria-pressed', on); });
    document.querySelectorAll('.sheet').forEach((sh) => sh.classList.toggle('on', sh.id === t.getAttribute('aria-controls')));
  });
  $('printCuts').addEventListener('click', () => { document.body.classList.add('print-cuts'); print(); });
  addEventListener('afterprint', () => document.body.classList.remove('print-cuts'));

  const board = [[500, '', 'Top'], [500, '', 'Top'], [500, '', 'Top'], [500, 'r', 'Rip'], [500, 'r', 'Rip'], [500, 'r', 'Rip'], [500, 'r', 'Rip']];
  $('board').innerHTML = board.map(([w, c, l]) => `<div class="seg ${c}" style="width:${w / 5000 * 100}%">${l}</div>`).join('');

  /* Shopping list with saved ticks */
  let got = Reno.store.get('bench:shop', []);
  const shops = [...new Set(BENCH.shop.map((i) => i.shop))];
  $('shopList').innerHTML = shops.map((sh) => {
    const items = BENCH.shop.filter((i) => i.shop === sh);
    const sum = items.reduce((s, i) => s + i.price, 0);
    return `<div><h3><span>${sh}</span><span class="mute">${Reno.money(sum)}</span></h3><ul class="checks">${items.map((i) => `<li><label>
<input type="checkbox" data-id="${i.id}"${got.includes(i.id) ? ' checked' : ''}>
<span class="what">${esc(i.name)}<small>${esc(i.qty)}${i.note ? ' · ' + esc(i.note) : ''} · <a href="${i.url}" target="_blank" rel="noopener">listing</a></small></span>
<span class="price">${Reno.money(i.price)}</span></label></li>`).join('')}</ul></div>`;
  }).join('');
  const updateShop = () => {
    const left = BENCH.shop.reduce((s, i) => s + (got.includes(i.id) ? 0 : i.price), 0);
    $('leftAmt').textContent = Reno.money(left);
    $('leftTxt').textContent = left === 0 ? 'Everything’s bought. Nice.' : 'left to buy, of ' + Reno.money(BENCH.total);
  };
  $('shopList').addEventListener('change', (e) => {
    const id = e.target.dataset.id; if (!id) return;
    got = e.target.checked ? [...new Set([...got, id])] : got.filter((x) => x !== id);
    Reno.store.set('bench:shop', got); updateShop();
  });
  updateShop();

  /* Cushion fit check */
  const drawGap = (w, d) => {
    const s = 0.62, gw = 645 * s, gd = 500 * s, x0 = 60, y0 = 30;
    const cw = Math.min(w, 900) * s, cd = Math.min(d, 800) * s;
    const over = w > 645 || d > 550;
    return `<svg viewBox="0 0 520 400" role="img" aria-label="Top view of one cushion in its gap"><g font-family="Inter,sans-serif" font-size="14">
<rect x="${x0 - 40}" y="${y0}" width="40" height="${gd}" fill="rgba(207,155,94,.4)" stroke="#C8955A"/><rect x="${x0 + gw}" y="${y0}" width="40" height="${gd}" fill="rgba(207,155,94,.4)" stroke="#C8955A"/>
<rect x="${x0}" y="${y0}" width="${gw}" height="${gd}" fill="none" stroke="#8B9198" stroke-dasharray="6 5"/>
<rect x="${x0 + (gw - cw) / 2}" y="${y0}" width="${cw}" height="${cd}" rx="14" fill="${over ? 'rgba(255,138,128,.35)' : 'rgba(107,112,121,.8)'}" stroke="${over ? '#FF8A80' : '#E9E6E1'}" stroke-width="2"/>
<text x="${x0 + gw / 2}" y="${y0 + gd + 26}" text-anchor="middle" fill="#8B9198">gap 645 wide · 500 deep · front edge below</text>
<line x1="${x0 - 40}" y1="${y0 + gd}" x2="${x0 + gw + 40}" y2="${y0 + gd}" stroke="#E9E6E1" stroke-width="2"/>
<text x="${x0 - 20}" y="${y0 - 10}" text-anchor="middle" fill="#C8955A">table</text><text x="${x0 + gw + 20}" y="${y0 - 10}" text-anchor="middle" fill="#C8955A">table</text></g></svg>`;
  };
  const fit = () => {
    const w = +$('cw').value || 0, d = +$('cd').value || 0, h = +$('ch').value || 0;
    const notes = []; let ok = true;
    if (w > 645) { ok = false; notes.push(`Too wide: ${w - 645} mm more than the gap.`); } else if (w < 560) notes.push(`Leaves ${645 - w} mm of bench showing.`);
    if (d > 550) { ok = false; notes.push(`Hangs ${d - 500} mm over the front.`); } else if (d > 500) notes.push(`Overhangs the front by ${d - 500} mm, which is fine.`); else if (d < 450) notes.push(`Leaves ${500 - d} mm of the top bare.`);
    const seat = 420 + h;
    if (h && (h < 60 || h > 110)) notes.push(`Seat would be ${seat} high; the tables are at 500.`);
    const v = $('verdict');
    v.className = 'verdict' + (!ok ? ' bad' : notes.length ? ' warn' : '');
    v.querySelector('b').textContent = !ok ? 'Won’t fit' : notes.length ? 'Fits, with notes' : 'Fits nicely';
    v.querySelector('p').textContent = notes.length ? notes.join(' ') : `Seat height ${seat}, level with the side tables.`;
    $('gapDraw').innerHTML = drawGap(w, d);
  };
  ['cw', 'cd', 'ch'].forEach((id) => $(id).addEventListener('input', fit)); fit();

  /* Build steps with saved ticks */
  let done = Reno.store.get('bench:steps', []);
  $('stepList').innerHTML = BENCH.steps.map((s, i) => `<li><label><input type="checkbox" data-i="${i}"${done[i] ? ' checked' : ''}>
<span class="what"><b>${i + 1}. ${esc(s.t)}</b><small>${esc(s.d)}</small></span><span class="time">${esc(s.time)}<a class="go" href="build.html?step=${i + 1}" aria-label="Start step ${i + 1} in build mode">Start ›</a></span></label></li>`).join('');
  $('stepList').addEventListener('change', (e) => {
    const i = e.target.dataset.i; if (i == null) return;
    done[i] = e.target.checked; Reno.store.set('bench:steps', done); updateProgress();
  });

  function updateProgress() {
    const p = BENCH.progress();
    $('progCount').textContent = `${p.doneOfAll} of ${p.all} done`;
    $('progPct').textContent = Math.round(p.frac * 100) + '%';
    $('progBar').style.width = (p.frac * 100).toFixed(1) + '%';
    $('progHead').textContent = p.stepsDone === p.steps ? 'Built. Time to sit down.' : `You’re already ${p.doneOfAll} steps in.`;
    $('progSub').textContent = p.stepsDone === 0 ? 'Design and cut plans are done. Next up: buy the materials and get the sheets cut.' : 'Next up: ' + p.next.charAt(0).toLowerCase() + p.next.slice(1) + '.';
  }
  updateProgress();
  addEventListener('pageshow', () => { done = Reno.store.get('bench:steps', []); document.querySelectorAll('#stepList input').forEach((c) => { c.checked = !!done[c.dataset.i]; }); updateProgress(); });
})();
