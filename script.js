(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Mobile menu */
  const burger = $('#burger'), nav = $('#nav');
  const closeMenu = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', nav).forEach(a => a.addEventListener('click', closeMenu));

  /* Active nav link on scroll */
  const links = $$('a', nav);
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => io.observe(s));

  /* Services slider */
  const track = $('#svcTrack'), prev = $('#svcPrev'), next = $('#svcNext');
  if (track) {
    const step = () => { const s = track.firstElementChild; return s.getBoundingClientRect().width + 28; };
    const smooth = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const sync = () => {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth }));
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  /* Contact form — sends message via Telegram to @robgk14 */
  const form = $('#contactForm'), err = $('#formErr');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const name    = (d.get('name')    || '').trim();
    const email   = (d.get('email')   || '').trim();
    const phone   = (d.get('phone')   || '').trim();
    const msg     = (d.get('message') || '').trim();
    const ok = name && msg && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    err.hidden = !!ok;
    if (!ok) return;

    const text = `📩 Portfolio message\n\nName: ${name}\nEmail: ${email}` +
                 (phone ? `\nPhone: ${phone}` : '') +
                 `\n\nMessage:\n${msg}`;
    const tgUrl = `https://t.me/robgk14?text=${encodeURIComponent(text)}`;

    /* Show a success state before opening Telegram */
    const btn = form.querySelector('[type="submit"]');
    btn.textContent = 'Opening Telegram…';
    btn.disabled = true;
    setTimeout(() => {
      window.open(tgUrl, '_blank', 'noopener');
      form.reset();
      btn.textContent = 'Message sent ✓';
      setTimeout(() => { btn.textContent = 'Send Message'; btn.disabled = false; }, 3000);
    }, 300);
  });

  $('#year').textContent = new Date().getFullYear();
})();
