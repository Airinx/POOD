/* =========================================================
   POOD™ — script.js
   ========================================================= */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pick = (arr, avoid) => {
    if (arr.length < 2) return arr[0];
    let x; do { x = arr[Math.floor(Math.random() * arr.length)]; } while (x === avoid);
    return x;
  };

  /* ---------- Loader ---------- */
  const loader = $('#loader');
  const loaderMsg = $('#loaderMsg');
  const loadingLines = ['Growing broccoli…', 'Consulting with Pood…', 'Loading chicken intelligence…', 'Asking Pood for permission…', 'Pood is thinking. Please wait.'];
  let li = 0;
  const loaderTimer = setInterval(() => { li = (li + 1) % loadingLines.length; loaderMsg.textContent = loadingLines[li]; }, 320);
  const hideLoader = () => { clearInterval(loaderTimer); loader.classList.add('done'); };
  if (reduceMotion) hideLoader();
  else window.addEventListener('load', () => setTimeout(hideLoader, 900));
  setTimeout(hideLoader, 3500); // safety net

  /* ---------- Long marquees: duplicate text so the loop never shows a gap ---------- */
  const tape = $('.tape span');
  if (tape) tape.textContent = tape.textContent.repeat(3);

  /* ---------- Nav: smooth scroll, mobile menu, scroll-spy ---------- */
  const nav = $('#nav');
  const burger = $('#burger');
  const links = $('#navLinks');
  const navLinks = $$('.nav__link');

  const closeMenu = () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); };
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  document.addEventListener('click', e => {
    if (links.classList.contains('open') && !links.contains(e.target) && !burger.contains(e.target)) closeMenu();
  });

  // Smooth scroll for every in-page link (offset handled by CSS scroll-padding-top)
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-placeholder')) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    if (id === '#home') window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', id);
  });

  const sections = $$('main section[id]');
  const setActive = id => navLinks.forEach(l => {
    const on = l.getAttribute('href') === '#' + id;
    l.classList.toggle('active', on);
    if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
  });
  const spy = () => {
    const line = window.innerHeight * 0.35;
    let current = sections[0].id;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1].id;
    setActive(current);
    nav.classList.toggle('scrolled', window.scrollY > 10);
  };
  let ticking = false;
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { spy(); ticking = false; }); } }, { passive: true });
  window.addEventListener('resize', spy);
  spy();

  /* ---------- Reveal on scroll + counters + bars ---------- */
  const animateCount = el => {
    const to = +el.dataset.to;
    if (reduceMotion || to === 0) { el.textContent = to; return; }
    const dur = 1400, t0 = performance.now();
    const step = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add('in');
        if (el.classList.contains('count')) animateCount(el);
        if (el.classList.contains('rstats')) $$('em[data-w]', el).forEach(b => { b.style.width = b.dataset.w + '%'; });
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal, .count, .rstats').forEach(el => io.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
    $$('.count').forEach(el => { el.textContent = el.dataset.to; });
    $$('em[data-w]').forEach(b => { b.style.width = b.dataset.w + '%'; });
  }

  /* ---------- Modal ---------- */
  const modal = $('#modal');
  const mCard = $('.modal__card', modal);
  const mTitle = $('#modalTitle');
  const mBody = $('#modalBody');
  const mArt = $('#modalArt');
  const mOk = $('#modalOk');
  let lastFocus = null;

  function openModal({ title, lines = [], ok = 'OK', art = 'pood', danger = false, demo = '', qr = false }) {
    $('#modalQr').hidden = !qr;
    lastFocus = document.activeElement;
    mTitle.textContent = title;
    mBody.replaceChildren(...lines.map(t => { const p = document.createElement('p'); p.textContent = t; return p; }));
    if (demo) { const d = document.createElement('p'); d.className = 'demo'; d.textContent = demo; mBody.append(d); }
    mArt.replaceChildren();
    if (art === 'pood') { const img = new Image(); img.src = 'assets/pood-front.jpg'; img.alt = ''; mArt.append(img); }
    else mArt.textContent = art;
    mOk.textContent = ok;
    modal.classList.toggle('modal--danger', danger);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    mOk.focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') { // keep focus inside modal
      const f = $$('button, a[href]', mCard).filter(el => el.offsetParent !== null); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Toast ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.append(toastEl); }
    toastEl.textContent = msg;
    requestAnimationFrame(() => toastEl.classList.add('show'));
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 3400);
  }

  /* ---------- Feature B: Mood detector ---------- */
  const moods = [
    { e: '😊', n: 'Happy', d: 'Pood approves of your existence.' },
    { e: '😵‍💫', n: 'Confused', d: 'Pood has forgotten why it is here.' },
    { e: '🥦', n: 'Hungry', d: 'Pood demands broccoli.' },
    { e: '😴', n: 'Sleepy', d: 'Pood is unavailable at this time.' },
    { e: '🤨', n: 'Suspicious', d: 'Pood is watching you.' },
    { e: '🌍', n: 'World Domination Mode', d: 'Humanity has approximately 5 minutes.', world: true }
  ];
  const moodOut = $('#moodOut'), moodBtn = $('#moodBtn');
  let lastMood = null;
  moodBtn.addEventListener('click', () => {
    moodBtn.disabled = true;
    moodOut.classList.remove('mood--world', 'pop');
    moodOut.innerHTML = '<span class="mood__emoji">🔍</span><strong class="mood__name">Scanning…</strong><span class="mood__desc">Consulting with Pood…</span>';
    setTimeout(() => {
      const m = pick(moods, lastMood); lastMood = m;
      moodOut.innerHTML = '';
      const e = Object.assign(document.createElement('span'), { className: 'mood__emoji', textContent: m.e });
      const n = Object.assign(document.createElement('strong'), { className: 'mood__name', textContent: m.n });
      const d = Object.assign(document.createElement('span'), { className: 'mood__desc', textContent: m.d });
      moodOut.append(e, n, d);
      moodOut.classList.toggle('mood--world', !!m.world);
      void moodOut.offsetWidth; moodOut.classList.add('pop');
      moodBtn.disabled = false;
      moodBtn.textContent = 'CHECK AGAIN';
    }, reduceMotion ? 50 : 650);
  });

  /* ---------- Feature C: Fact generator ---------- */
  const facts = [
    'Pood once stared at a wall for 6 hours and won.',
    'Pood has never lost an argument. Mostly because nobody understands it.',
    "Pood's favorite exercise is doing absolutely nothing.",
    'Pood has 3 brain cells. All of them are on vacation.',
    'Pood is legally classified as a vegetable in exactly zero countries.',
    'Pood has been banned from 7 broccoli fields. Allegedly.',
    'Pood does not blink. Pood waits for you to blink first.',
    'Pood\'s hair has its own fan club. Pood is not a member.',
    'Pood once attended a meeting. Productivity dropped 40%. Morale rose 300%.',
    'Pood can count to potato.'
  ];
  const factOut = $('#factOut'), factBtn = $('#factBtn');
  let lastFact = null, factN = 0;
  factBtn.addEventListener('click', () => {
    const f = pick(facts, lastFact); lastFact = f; factN++;
    factOut.classList.remove('pop');
    $('.fact__n', factOut).textContent = 'FACT #' + String(factN).padStart(3, '0');
    $('.fact__text', factOut).textContent = f;
    void factOut.offsetWidth; factOut.classList.add('pop');
  });

  /* ---------- Feature A: Do Not Press ---------- */
  const dnpBtn = $('#dnpBtn'), dnpCount = $('#dnpCount'), flash = $('#flash');
  let presses = 0;
  const dnpNotes = ['', '', '(Pood noticed)', '(Pood is writing this down)', '(stop)'];
  dnpBtn.addEventListener('click', () => {
    presses++;
    dnpCount.textContent = `Pressed: ${presses} ${dnpNotes[Math.min(presses, dnpNotes.length - 1)]}`;
    const fire = () => openModal({
      title: 'YOU HAVE AWAKENED THE POOD.',
      lines: ['POOD KNOWS WHAT YOU DID.'],
      ok: 'I AM SORRY, POOD', danger: true
    });
    if (reduceMotion) { fire(); return; }
    flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on');
    document.body.classList.add('quake');
    setTimeout(() => { document.body.classList.remove('quake'); fire(); }, 1000);
  });

  /* ---------- Quantity + Adopt ---------- */
  const qtyEl = $('#qty'), minus = $('#qtyMinus'), plus = $('#qtyPlus'), qtyNote = $('#qtyNote');
  const MAX = 99;
  let qty = 1;
  const qtyLines = q => q === 1 ? '' : q < 5 ? 'A Pood committee.' : q < MAX ? 'A Pood army.' : 'Maximum Pood.';
  const renderQty = () => { qtyEl.textContent = qty; minus.disabled = qty <= 1; plus.disabled = qty >= MAX; qtyNote.textContent = qtyLines(qty); };
  minus.addEventListener('click', () => { qty = Math.max(1, qty - 1); renderQty(); });
  plus.addEventListener('click', () => { qty = Math.min(MAX, qty + 1); renderQty(); });
  renderQty();

  $('#adoptBtn').addEventListener('click', () => openModal({
    title: 'CONGRATULATIONS!',
    lines: [
      `You want ${qty === 1 ? 'Pood' : qty + ' Poods'}. Your previous life is suspended.`
    ],
    ok: 'I ACCEPT MY FATE',
    qr: true,
    demo: 'Demo only · No payment taken'
  }));

  /* ---------- Contact form ---------- */
  const form = $('#contactForm'), fName = $('#cName'), fEmail = $('#cEmail'), fMsg = $('#cMsg'), err = $('#formErr'), ok = $('#formOk'), formBtn = $('#formBtn');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fields = [fName, fEmail, fMsg];
    fields.forEach(f => f.classList.remove('invalid'));
    const bad = fields.filter(f => !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim())));
    if (bad.length) {
      bad.forEach(f => f.classList.add('invalid'));
      err.textContent = bad.includes(fEmail) && fEmail.value.trim()
        ? 'That email looks suspicious. Even Pood is confused.'
        : 'Pood refuses to read empty fields. Please fill everything in.';
      bad[0].focus();
      return;
    }
    err.textContent = '';
    formBtn.disabled = true;
    formBtn.textContent = 'ASKING POOD FOR PERMISSION…';
    setTimeout(() => {
      const name = fName.value.trim().split(' ')[0];
      ok.innerHTML = '';
      const s = document.createElement('strong'); s.textContent = `Thank you, ${name}!`;
      const p = document.createElement('p'); p.textContent = 'Pood stared at it. Expect a reply in 3–5 centuries. (Demo — nothing was sent.)';
      ok.append(s, p);
      ok.hidden = false;
      form.reset();
      formBtn.disabled = false;
      formBtn.textContent = 'SEND ANOTHER';
    }, reduceMotion ? 50 : 900);
  });

  // Placeholder social links
  const phMsg = $('#phMsg');
  $$('[data-placeholder]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    phMsg.textContent = 'Placeholder link — coming soon.';
  }));

  /* ---------- Easter egg 1: logo × 5 ---------- */
  const logo = $('#logo');
  let logoClicks = 0, logoT;
  logo.addEventListener('click', () => {
    logo.classList.remove('wiggle'); void logo.offsetWidth; logo.classList.add('wiggle');
    logoClicks++;
    clearTimeout(logoT);
    logoT = setTimeout(() => { logoClicks = 0; }, 1600);
    if (logoClicks >= 5) {
      logoClicks = 0;
      openModal({ title: 'SECRET UNLOCKED', art: '🥦', lines: ['You are now a Junior Broccoli Officer. Tell no one.'], ok: 'I WILL TELL NO ONE' });
    } else if (logoClicks === 1) {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });

  /* ---------- Easter egg 2: poke hero Pood ---------- */
  const heroPood = $('#heroPood'), speech = $('#speech');
  const pokes = ['Excuse me??', 'Pood did not consent to this.', 'One more poke and I tell the broccoli.', 'Fine. You may adopt me.', 'I am not a button.', 'Pood has filed a complaint.', '…bok?'];
  let pokeT, pokeI = 0;
  heroPood.addEventListener('click', () => {
    heroPood.classList.remove('boing'); void heroPood.offsetWidth; heroPood.classList.add('boing');
    speech.textContent = pokes[pokeI++ % pokes.length];
    speech.classList.add('show');
    clearTimeout(pokeT);
    pokeT = setTimeout(() => speech.classList.remove('show'), 2200);
  });

  /* ---------- Easter egg 3: tiny broccoli ---------- */
  const secretFacts = [
    'Secret fact: Pood was never discovered. Pood discovered us.',
    'Secret fact: the "™" in POOD™ stands for "Too Much".',
    'Secret fact: every time you close this tab, Pood gets slightly offended.'
  ];
  let sf = 0;
  $('#tinyBroc').addEventListener('click', () => openModal({ title: 'YOU FOUND THE TINY BROCCOLI', art: '🔎', lines: [secretFacts[sf++ % secretFacts.length]], ok: 'I KNEW IT' }));

  /* ---------- Easter egg 4: Konami code → broccoli rain ---------- */
  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let ci = 0;
  const rain = $('#rain');
  document.addEventListener('keydown', e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    ci = k === code[ci] ? ci + 1 : (k === code[0] ? 1 : 0);
    if (ci === code.length) {
      ci = 0;
      toast('🥦 BROCCOLI PROTOCOL ACTIVATED. Pood is pleased.');
      if (reduceMotion) return;
      for (let i = 0; i < 40; i++) {
        const s = document.createElement('span');
        s.textContent = i % 5 ? '🥦' : '🐥';
        s.style.left = Math.random() * 100 + 'vw';
        s.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
        s.style.animationDelay = Math.random() * 1.2 + 's';
        rain.append(s);
        s.addEventListener('animationend', () => s.remove());
      }
    }
  });

  console.info('%cPOOD™', 'font:bold 28px sans-serif;color:#477A42', '\nPood sees you in the console. Try the Konami code (↑↑↓↓←→←→BA).');
})();
