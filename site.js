// Shared by service pages and contact: frosted menu with Services dropdown, and scroll fade-ins.
(() => {
  const nav = document.getElementById('nav');
  if (nav) {
    // Services mega menu (desktop): opens on hover or click, closes on leave, Escape or outside click
    const trigger = document.getElementById('megaTrigger');
    const mega = document.getElementById('navMega');
    const veil = document.getElementById('navVeil');
    const megaLinks = () => mega.querySelectorAll('a');
    let pinned = false;
    const openMega = () => { nav.classList.add('is-mega'); trigger.setAttribute('aria-expanded', 'true'); mega.inert = false; };
    const closeMega = () => { pinned = false; nav.classList.remove('is-mega'); trigger.setAttribute('aria-expanded', 'false'); mega.inert = true; };
    mega.inert = true;
    trigger.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') openMega(); });
    trigger.addEventListener('click', () => {
      if (nav.classList.contains('is-mega') && pinned) closeMega();
      else { pinned = true; openMega(); }
    });
    trigger.addEventListener('keydown', e => {
      const isOpen = nav.classList.contains('is-mega');
      if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey && isOpen)) {
        e.preventDefault(); pinned = true; openMega(); megaLinks()[0].focus();
      }
    });
    mega.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const links = megaLinks();
      if (e.shiftKey && e.target === links[0]) { e.preventDefault(); trigger.focus(); }
      else if (!e.shiftKey && e.target === links[links.length - 1]) { e.preventDefault(); closeMega(); trigger.nextElementSibling.focus(); }
    });
    document.querySelectorAll('.nav__links > a, .nav__actions').forEach(el => el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') closeMega(); }));
    nav.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !pinned) closeMega(); });
    veil.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !pinned) closeMega(); });
    veil.addEventListener('pointerdown', closeMega);
    mega.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMega));
    nav.addEventListener('focusout', e => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) closeMega(); });
  
    // Mobile drawer
    const toggle = document.getElementById('navToggle');
    const drawer = document.getElementById('navDrawer');
    const mServices = document.getElementById('mServices');
    const mList = document.getElementById('mServicesList');
    const setDrawer = open => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      drawer.inert = !open;
      document.documentElement.style.overflow = open ? 'hidden' : '';
    };
    drawer.inert = true;
    toggle.addEventListener('click', () => setDrawer(!nav.classList.contains('is-open')));
    mServices.addEventListener('click', () => {
      const open = mList.hidden;
      mList.hidden = !open;
      mServices.setAttribute('aria-expanded', open);
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
  
    document.addEventListener('pointerdown', e => { if (!nav.contains(e.target)) { closeMega(); if (nav.classList.contains('is-open')) setDrawer(false); } }, true);
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (nav.classList.contains('is-mega')) { closeMega(); trigger.focus(); }
      else if (nav.classList.contains('is-open')) { setDrawer(false); toggle.focus(); }
    });
    matchMedia('(max-width: 960px)').addEventListener('change', () => { closeMega(); setDrawer(false); });
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.scroll-anim').forEach(el => io.observe(el));
})();
