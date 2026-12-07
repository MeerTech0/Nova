(() => {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- OS detect ---------- */
  const ua = navigator.userAgent;
  const os = /Win/i.test(ua) ? 'windows' : /Mac/i.test(ua) ? 'macos' : /Linux|X11/i.test(ua) ? 'linux' : '';
  const labels = { windows: 'for Windows', macos: 'for macOS', linux: 'for Linux' };
  const osTag = $('[data-os]');
  if (osTag && labels[os]) osTag.textContent = labels[os];

  /* ---------- install tabs ---------- */
  const tabs = $$('.os-tab');
  const panels = $$('.os-panel');
  function selectOS(key) {
    tabs.forEach(t => {
      const on = t.dataset.os === key;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    panels.forEach(p => p.classList.toggle('active', p.dataset.panel === key));
  }
  tabs.forEach(t => t.addEventListener('click', () => selectOS(t.dataset.os)));
  if (labels[os]) selectOS(os);

  /* ---------- reveal on scroll ---------- */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const targets = $$('.section > *, .card, .mem-card, .install-card, .hero-copy, .hero-stage');
    targets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity .6s ease, transform .6s ease';
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.style.opacity = '1';
        e.target.style.transform = 'none';
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => io.observe(el));
  }

  /* ---------- subtle parallax on the hero bot ---------- */
  const bot = $('.hero-bot');
  if (bot && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let raf = null;
    window.addEventListener('pointermove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const dx = (e.clientX / innerWidth  - .5) * 10;
        const dy = (e.clientY / innerHeight - .5) * -8;
        bot.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.03)`;
        raf = null;
      });
    }, { passive: true });
    bot.style.transition = 'transform .3s ease-out';
  }

  /* ---------- year ---------- */
  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
})();
