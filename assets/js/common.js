/* Reno: helpers shared by every page */
(function () {
  document.documentElement.classList.add('js');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // Saved progress lives in this browser only
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('reno:' + key); return v == null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('reno:' + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    }
  };

  const money = (n) => '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // Nav gets a hairline once the page scrolls
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Sections slide up as they come into view
  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !still.matches) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.remove('pending'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pending'); io.observe(el); } });
  }

  // A warm light that follows the pointer
  function spotlight(el) {
    if (!el) return;
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });
  }

  // Progress ring helper: r=50 circle in a 120 box
  function ring(svg, frac) {
    const c = svg.querySelector('.fg'); const len = 2 * Math.PI * 50;
    c.setAttribute('stroke-dasharray', len.toFixed(1));
    c.setAttribute('stroke-dashoffset', (len * (1 - frac)).toFixed(1));
    const t = svg.querySelector('text'); if (t) t.textContent = Math.round(frac * 100) + '%';
    svg.setAttribute('aria-label', Math.round(frac * 100) + ' percent done');
  }

  // Light up the nav and dock link for the section you're reading
  const groups = [...document.querySelectorAll('.nav .links, .dock')].map((g) =>
    [...g.querySelectorAll('a[href^="#"]')].map((a) => ({ a, t: document.querySelector(a.getAttribute('href')) })).filter((x) => x.t));
  if (groups.some((g) => g.length)) {
    let raf = 0;
    const spy = () => {
      raf = 0;
      const line = innerHeight * 0.38, bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      for (const g of groups) {
        let on = null, best = -Infinity;
        for (const x of g) { const t = x.t.getBoundingClientRect().top; if (t <= line && t > best) { best = t; on = x; } }
        if (bottom) on = g.reduce((m, x) => (!m || x.t.getBoundingClientRect().top > m.t.getBoundingClientRect().top ? x : m), null);
        for (const x of g) x === on ? x.a.setAttribute('aria-current', 'location') : x.a.removeAttribute('aria-current');
      }
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(spy); }, { passive: true });
    addEventListener('resize', spy); spy();
  }

  window.Reno = { store, money, spotlight, ring, still };
})();
