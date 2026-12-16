/* The bench in 3D. BenchModel.mount(host, options) returns controls for the page. */
(function () {
  const S = 0.001;           // mm to metres
  const CX = 1500, CD = 250; // centre of the bench, in mm
  const L = 150;             // pull-apart lift

  function glowTexture() {
    const c = document.createElement('canvas'); c.width = 8; c.height = 256;
    const g = c.getContext('2d').createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, 'rgba(255,190,110,1)'); g.addColorStop(0.25, 'rgba(255,160,70,.45)'); g.addColorStop(1, 'rgba(255,140,50,0)');
    const x = c.getContext('2d'); x.fillStyle = g; x.fillRect(0, 0, 8, 256);
    const t = new THREE.CanvasTexture(c); return t;
  }

  function mount(host, opt) {
    const o = Object.assign({ controls: true, zoom: true, autoRotate: true, night: true, stage: 4, view: 'front', onPick: null, tilt: false, bg: null }, opt);
    const fail = (m) => { host.innerHTML = '<p class="m3d-msg">' + m + '</p>'; return null; };
    if (!window.THREE || !THREE.OrbitControls) return fail('The 3D model could not load. Reload the page to try again.');
    let ren;
    try { ren = new THREE.WebGLRenderer({ antialias: true }); } catch (e) { return fail('This browser has 3D turned off, so the model can\u2019t show here. The drawings below have every size.'); }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    ren.setPixelRatio(Math.min(devicePixelRatio, 2));
    ren.physicallyCorrectLights = false;
    host.querySelectorAll('.m3d-msg').forEach((m) => m.remove());
    host.appendChild(ren.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
    const root = new THREE.Group(); scene.add(root);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x6b7a8f, 0.9); scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffffff, 0.8); sun.position.set(-2, 4, 3); scene.add(sun);
    const leds = [-1.1, -0.37, 0.37, 1.1].map((x) => { const p = new THREE.PointLight(0xffa850, 0, 1.4, 2); p.position.set(x, 0.035, 0.22); root.add(p); return p; });

    const col = { ply: 0xd8b07a, shelf: 0xecc996, cleat: 0xe8a090, door: 0x30353b, handle: 0x111111, cushion: 0x6b7079, table: 0xcf9b5e, plinth: 0x2a2e33, deck: 0x8f8a84, wall: 0xb9c3cf, box: 0x2b3035 };
    const mats = {}; for (const k in col) mats[k] = new THREE.MeshStandardMaterial({ color: col[k], roughness: 0.85, metalness: 0 });
    mats.handle.roughness = 0.4; mats.handle.metalness = 0.4;
    const edge = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35 });

    const items = [];   // things that move when pulled apart or built up
    const picks = [];   // meshes you can tap
    const doors = [];   // { pivot, sign }
    const tops = [];

    function box(name, size, x0, x1, y0, y1, d0, d1, m, ex, stage, parent) {
      const g = new THREE.BoxGeometry((x1 - x0) * S, (y1 - y0) * S, (d1 - d0) * S);
      const mesh = new THREE.Mesh(g, mats[m]);
      mesh.position.set(((x0 + x1) / 2 - CX) * S, (y0 + y1) / 2 * S, -((d0 + d1) / 2 - CD) * S);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), edge));
      mesh.userData = { name, size };
      if (parent) { mesh.position.sub(parent.position); parent.add(mesh); }
      else { root.add(mesh); track(mesh, ex, stage); }
      picks.push(mesh);
      return mesh;
    }
    function track(obj, ex, stage) {
      obj.userData.base = obj.position.clone();
      obj.userData.ex = new THREE.Vector3(ex[0] * S, ex[1] * S, ex[2] * S);
      obj.userData.stage = stage; obj.userData.appear = stage <= o.stage ? 1 : 0;
      items.push(obj);
    }

    for (const [ox, mod] of [[0, 'A'], [1500, 'B']]) {
      const mx = mod === 'A' ? -120 : 120, tag = mod === 'A' ? 'module A (shoes)' : 'module B (storage)';
      box('Plinth, front', '1500 × 45, set back 50', ox, ox + 1500, 0, 45, 68, 86, 'plinth', [mx, 0, 0], 1);
      box('Plinth, back', '1500 × 45', ox, ox + 1500, 0, 45, 482, 500, 'plinth', [mx, 0, 0], 1);
      for (const x of [0, 741, 1482]) box('Plinth, cross piece', '396 × 45', ox + x, ox + x + 18, 0, 45, 86, 482, 'plinth', [mx, 0, 0], 1);
      box('Bottom, ' + tag, '1464 × 464, drain holes', ox + 18, ox + 1482, 45, 63, 18, 482, 'ply', [mx, L, 0], 2);
      box('End, ' + tag, '482 × 357', ox, ox + 18, 45, 402, 18, 500, 'box', [mx - 160, L, 0], 2);
      box('End, ' + tag, '482 × 357', ox + 1482, ox + 1500, 45, 402, 18, 500, 'box', [mx + 160, L, 0], 2);
      box('Back, ' + tag, '1464 × 357', ox + 18, ox + 1482, 45, 402, 482, 500, 'ply', [mx, L, -260], 2);
      box('Divider, ' + tag, '464 × 339, holds up the top', ox + 741, ox + 759, 63, 402, 18, 482, 'ply', [mx, L, 0], 2);
      box('Top, ' + tag, '1500 × 500', ox, ox + 1500, 402, 420, 0, 500, 'box', [mx, L + 330, 0], 2);
      if (mod === 'A') {
        box('Shoe shelf', '721 × 440, lifts out', ox + 19, ox + 740, 223, 241, 30, 470, 'shelf', [mx, L + 40, 330], 2);
        box('Shoe shelf', '721 × 440, lifts out', ox + 760, ox + 1481, 223, 241, 30, 470, 'shelf', [mx, L + 40, 330], 2);
        for (const x of [18, 723, 759, 1464]) box('Shelf cleat', '440 × 45, top 160 above the bottom', ox + x, ox + x + 18, 178, 223, 30, 470, 'cleat', [mx, L, 0], 2);
      }
      // Doors hinge on the outer ends and open from the middle
      for (const [x0, x1, hinge, sign, hx] of [[ox + 2, ox + 748, ox + 2, -1, ox + 684], [ox + 752, ox + 1498, ox + 1498, 1, ox + 808]]) {
        const pivot = new THREE.Group();
        pivot.position.set((hinge - CX) * S, 0, CD * S);
        root.add(pivot); track(pivot, [mx, L, 420], 3);
        box('Door, ' + tag, '746 × 354, full overlay', x0, x1, 45, 399, -18, 0, 'door', null, 3, pivot);
        box('Handle', '160 mm black', hx, hx + 8, 140, 300, -40, -18, 'handle', null, 3, pivot);
        doors.push({ pivot, sign });
      }
    }

    function cushion(a, b) {
      const w = (b - a) * S, d = 490 * S, r = 40 * S, bv = 22 * S, h = 80 * S;
      const sh = new THREE.Shape(), x = -w / 2 + bv, y = -d / 2 + bv, W = w - 2 * bv, D = d - 2 * bv, R = Math.min(r, W / 2);
      sh.moveTo(x + R, y); sh.lineTo(x + W - R, y); sh.quadraticCurveTo(x + W, y, x + W, y + R); sh.lineTo(x + W, y + D - R); sh.quadraticCurveTo(x + W, y + D, x + W - R, y + D);
      sh.lineTo(x + R, y + D); sh.quadraticCurveTo(x, y + D, x, y + D - R); sh.lineTo(x, y + R); sh.quadraticCurveTo(x, y, x + R, y);
      const g = new THREE.ExtrudeGeometry(sh, { depth: h - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 5, curveSegments: 8 });
      g.rotateX(-Math.PI / 2); g.center();
      const m = new THREE.Mesh(g, mats.cushion);
      m.position.set(((a + b) / 2 - CX) * S, 460 * S, 0);
      m.userData = { name: 'Seat cushion', size: 'about 640 × 500 × 80, not bought yet' };
      root.add(m); track(m, [0, L + 620, 0], 4); picks.push(m); tops.push(m);
    }
    [[2.5, 642.5], [787.5, 1427.5], [1572.5, 2212.5], [2357.5, 2997.5]].forEach(([a, b]) => cushion(a, b));
    [645, 1430, 2215].forEach((a) => {
      const t = 'Side table, pine', ex = [0, L + 620, 0];
      const parts = [
        box(t, 'top 500 × 140', a, a + 140, 481, 500, 0, 500, 'table', ex, 4),
        box(t, 'side apron 500 × 61', a, a + 19, 420, 481, 0, 500, 'table', ex, 4),
        box(t, 'side apron 500 × 61', a + 121, a + 140, 420, 481, 0, 500, 'table', ex, 4),
        box(t, 'end apron 102 × 61', a + 19, a + 121, 420, 481, 0, 19, 'table', ex, 4),
        box(t, 'end apron 102 × 61', a + 19, a + 121, 420, 481, 481, 500, 'table', ex, 4)];
      tops.push(...parts);
    });

    // LED strip and the pool of light it throws on the deck
    const strip = new THREE.Mesh(new THREE.BoxGeometry(2.92, 0.004, 0.008), new THREE.MeshBasicMaterial({ color: 0xffd59a, transparent: true }));
    strip.position.set(0, 0.043, 0.19); root.add(strip);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.55), new THREE.MeshBasicMaterial({ map: glowTexture(), color: 0xffb060, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.002, 0.43); root.add(pool);

    const deck = new THREE.Mesh(new THREE.PlaneGeometry(16, 3.4), mats.deck);
    deck.rotation.x = -Math.PI / 2; deck.position.set(0, -0.001, 0.1); root.add(deck);
    const deckLines = new THREE.Group();
    for (let x = -8; x <= 8; x += 0.09) deckLines.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 0.0005, -0.27), new THREE.Vector3(x, 0.0005, 1.8)]), edge));
    root.add(deckLines);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.4), mats.wall);
    wall.position.set(0, 1.2, -(520 - CD) * S); root.add(wall);
    const boards = new THREE.Group();
    for (let y = 0.15; y < 2.4; y += 0.15) boards.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-8, y, wall.position.z + 0.001), new THREE.Vector3(8, y, wall.position.z + 0.001)]), edge));
    root.add(boards);

    // State that eases towards its goal every frame
    const st = { night: o.night, stage: o.stage, door: 0, doorGoal: 0, apart: 0, apartGoal: 0, glow: 0, glowGoal: 0, tx: 0, ty: 0, txGoal: 0, tyGoal: 0, showTops: true };
    function applyNight() {
      const n = st.night;
      scene.background = new THREE.Color(o.bg != null ? o.bg : n ? 0x0b0e12 : 0x1d2c3d);
      hemi.intensity = n ? 0.38 : 0.9; hemi.color.set(n ? 0x9fb4ff : 0xffffff);
      sun.intensity = n ? 0.3 : 0.8; sun.color.set(n ? 0x9fb4ff : 0xffffff);
      mats.wall.color.set(n ? 0x4a5560 : col.wall); mats.deck.color.set(n ? 0x6d6862 : col.deck);
    }
    applyNight();

    const ctl = new THREE.OrbitControls(cam, ren.domElement);
    ctl.enableDamping = true; ctl.minDistance = 1.2; ctl.maxDistance = 7; ctl.maxPolarAngle = Math.PI / 2 - 0.04;
    ctl.enableZoom = o.zoom; ctl.enablePan = false; ctl.enabled = o.controls;
    ctl.autoRotate = o.autoRotate && !still; ctl.autoRotateSpeed = 0.5;
    ctl.addEventListener('start', () => { ctl.autoRotate = false; });
    if (!o.controls) { ren.domElement.style.touchAction = 'auto'; host.style.touchAction = 'auto'; host.style.cursor = 'default'; }

    const views = { front: [1.7, 1.15, 2.9], hero: [0.9, 0.75, 3.1], low: [0.0, 0.55, 3.0] };
    function home() {
      const v = views[o.view] || views.front;
      const k = Math.max(1, 1.75 / (cam.aspect || 1.75));
      cam.position.set(v[0] * k, v[1] * k, v[2] * k); ctl.target.set(0, o.view === 'hero' ? 0.32 : 0.28, 0); ctl.update();
    }
    function size() {
      const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
      ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    }
    new ResizeObserver(() => { size(); }).observe(host); size(); home();

    let onScreen = true;
    if ('IntersectionObserver' in window) new IntersectionObserver((e) => { onScreen = e[0].isIntersecting; }).observe(host);

    const ease = (a, b, k) => (still ? b : Math.abs(b - a) < 0.0015 ? b : a + (b - a) * k);
    function frame() {
      requestAnimationFrame(frame);
      if (!onScreen) return;
      st.door = ease(st.door, st.doorGoal, 0.09);
      st.apart = ease(st.apart, st.apartGoal, 0.1);
      st.glowGoal = st.night && st.stage >= 4 ? 1 : 0;
      st.glow = ease(st.glow, st.glowGoal, 0.06);
      st.tx = ease(st.tx, st.txGoal, 0.05); st.ty = ease(st.ty, st.tyGoal, 0.05);
      for (const it of items) {
        const u = it.userData;
        u.appear = ease(u.appear, u.stage <= st.stage ? 1 : 0, 0.12);
        it.visible = u.appear > 0.01 && !(tops.includes(it) && !st.showTops);
        it.position.copy(u.base).addScaledVector(u.ex, st.apart);
        it.position.y += (1 - u.appear) * 0.35;
      }
      for (const d of doors) d.pivot.rotation.y = d.sign * st.door * 1.75;
      leds.forEach((l) => { l.intensity = st.glow * 1.3; });
      strip.visible = st.glow > 0.02; strip.material.opacity = st.glow;
      pool.material.opacity = st.glow * 0.9; pool.visible = st.glow > 0.02;
      const showWall = st.apart < 0.05; wall.visible = showWall; boards.visible = showWall;
      root.rotation.y = st.tx; root.rotation.x = st.ty;
      ctl.update(); ren.render(scene, cam);
    }
    frame();

    // Tap a part to see what it is
    if (o.onPick) {
      const ray = new THREE.Raycaster(), pt = new THREE.Vector2(); let down = null;
      ren.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
      ren.domElement.addEventListener('pointerup', (e) => {
        if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
        const r = ren.domElement.getBoundingClientRect();
        pt.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(pt, cam);
        const vis = (m) => { for (let p = m; p; p = p.parent) if (!p.visible) return false; return true; };
        const hit = ray.intersectObjects(picks.filter(vis), false)[0];
        o.onPick(hit ? hit.object.userData : null);
      });
    }

    return {
      setNight(b) { st.night = b; applyNight(); },
      setDoors(b) { st.doorGoal = b ? 1 : 0; },
      setApart(b) { st.apartGoal = b ? 1 : 0; if (b) st.doorGoal = 0; },
      setStage(n) { st.stage = n; },
      setTops(b) { st.showTops = b; },
      tilt(x, y) { st.txGoal = x * 0.35; st.tyGoal = y * 0.06; },
      reset() { st.doorGoal = 0; st.apartGoal = 0; st.showTops = true; home(); }
    };
  }

  window.BenchModel = { mount };
})();
