import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import Lenis from 'lenis';
import { site } from './content.mjs';
import { MORPH } from './morph.js';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin);
gsap.defaults({ ease: 'expo.out', duration: 1.1 });
window.__as = 1; // tells the inline fallback in <head> that the script is running

const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const session = (k, v) => {
  try {
    v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v);
  } catch {}
};
// The emblem and the monogram with matching points (precomputed), so the morph starts without a pause.
const toMono = { shape: MORPH[1], precompile: MORPH };

/* ---------- smooth scroll ---------- */
let lenis = null;
let velocity = 0;
if (!reduced) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', (e) => {
    velocity = e.velocity;
    ScrollTrigger.update();
  });
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- loader (first visit) and the veil between pages ---------- */
function intro() {
  const loader = $('.loader');
  const veil = $('.veil');
  const first = root.classList.contains('first');
  const arriving = root.classList.contains('arriving');
  session('as-leave', null);
  session('as-seen', '1');
  if (reduced || (!first && !arriving)) {
    loader.remove();
    root.classList.remove('first', 'arriving');
    return Promise.resolve();
  }
  if (!first) {
    loader.remove();
    return new Promise((done) => {
      gsap.fromTo(veil, { clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 0%)', duration: 1, ease: 'expo.inOut', delay: 0.1, onStart: () => setTimeout(done, 420), onComplete: () => root.classList.remove('arriving') });
    });
  }
  root.classList.remove('arriving');
  return new Promise((done) => {
    // The emblem arrives, then becomes the monogram: one shape morphing from the arch and gavel into the letters.
    const shape = $('[data-morph-in]', loader);
    gsap
      .timeline()
      .from(shape, { opacity: 0, scale: 0.8, transformOrigin: '50% 50%', duration: 1 })
      .to('.loader-line', { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.2)
      .to(shape, { morphSVG: toMono, duration: 1.6, ease: 'expo.inOut' }, '-=0.35')
      .from($$('.loader-name > *', loader), { opacity: 0, y: 14, duration: 0.8, stagger: 0.1 }, '-=0.9')
      .from('.loader-role', { opacity: 0, y: 12, duration: 0.7 }, '-=0.5')
      .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut', onStart: () => setTimeout(done, 380), onComplete: () => (loader.remove(), root.classList.remove('first')) }, '+=0.5');
  });
}

function transitions() {
  if (reduced) return;
  const veil = $('.veil');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /^(mailto|tel):/.test(a.getAttribute('href'))) return;
    if (url.pathname === location.pathname) return;
    e.preventDefault();
    session('as-leave', '1');
    // The veil opens from the point of the click, like a seal pressed onto the page.
    gsap.fromTo(veil, { clipPath: `circle(0% at ${e.clientX}px ${e.clientY}px)` }, { clipPath: `circle(150% at ${e.clientX}px ${e.clientY}px)`, duration: 0.8, ease: 'expo.inOut', onComplete: () => (location.href = url.href) });
  });
  // Coming back with the browser's back button restores the page as it was left.
  addEventListener('pageshow', (e) => {
    if (e.persisted) gsap.set(veil, { clipPath: 'circle(0% at 50% 50%)' });
  });
}

/* ---------- header ---------- */
function header() {
  const bar = $('[data-header]');
  const burger = $('[data-burger]');
  const menu = $('[data-menu]');
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    bar.classList.toggle('is-solid', y > 80);
    if (Math.abs(y - last) > 6) {
      bar.classList.toggle('is-hidden', y > last && y > 300 && burger.getAttribute('aria-expanded') !== 'true');
      last = y;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    bar.classList.remove('is-hidden');
    open ? lenis?.stop() : lenis?.start();
    if (open && !reduced) gsap.fromTo($$('nav a', menu), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, delay: 0.1 });
  });
  $('[data-to-top]')?.addEventListener('click', () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0 })));
}

/* ---------- the logo in the header: the emblem at the top of a page, the monogram once you scroll, and the other one on hover ---------- */
function brand(ready) {
  $$('[data-brand]').forEach((link) => {
    const shape = $('[data-morph-brand]', link);
    if (reduced) return;
    const morph = gsap.to(shape, { morphSVG: toMono, duration: 1, ease: 'none', paused: true }); // progress 0 = emblem, 1 = monogram
    let scrolled = scrollY > 140;
    let hover = false;
    let shown = null;
    const show = (mono, delay = 0) => {
      if (mono === shown) return;
      shown = mono;
      gsap.to(morph, { progress: mono ? 1 : 0, duration: 1.2, ease: 'expo.inOut', delay, overwrite: true });
    };
    const sync = (delay) => show(hover ? !scrolled : scrolled, delay);
    ready.then(() => sync(0.5));
    ScrollTrigger.create({ start: 140, end: 'max', onToggle: (st) => ((scrolled = st.isActive), shown !== null && sync()) });
    link.addEventListener('mouseenter', () => ((hover = true), sync()));
    link.addEventListener('mouseleave', () => ((hover = false), sync()));
  });
  // In the footer the monogram turns into the emblem and back while it is on screen.
  if (reduced) return;
  $$('[data-morph-loop]').forEach((shape) => {
    const morph = gsap.to(shape, { morphSVG: toMono, duration: 1, ease: 'none', paused: true }).progress(1);
    const tl = gsap
      .timeline({ repeat: -1, paused: true })
      .to(morph, { progress: 0, duration: 1.4, ease: 'expo.inOut' }, '+=1.4')
      .to(morph, { progress: 1, duration: 1.4, ease: 'expo.inOut' }, '+=2');
    ScrollTrigger.create({ trigger: shape, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? tl.play() : tl.pause()) });
  });
}

/* ---------- reveals ---------- */
function reveals(ready) {
  $$('[data-split]').forEach((el) => {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line-in' });
    gsap.set(el, { visibility: 'visible' });
    gsap.set(split.lines, { yPercent: 110 });
    const play = () => gsap.to(split.lines, { yPercent: 0, duration: 1.3, stagger: 0.1 });
    if (el.hasAttribute('data-split-now')) ready.then(play);
    else ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play });
  });
  ScrollTrigger.batch('[data-rise]', { start: 'top 90%', once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, overwrite: true }) });
  ready.then(() => {
    gsap.to('[data-fade]', { opacity: 1, duration: 1.2, stagger: 0.12, delay: 0.25 });
    gsap.to('[data-line]', { scaleX: 1, duration: 1.6, ease: 'expo.inOut', delay: 0.2 });
  });

  // The statement is read word by word as it scrolls through the screen.
  $$('[data-scrub]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'w' });
    gsap.to(split.words, { opacity: 1, ease: 'none', stagger: 0.5, scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 55%', scrub: 0.6 } });
  });

  // Figures count up once.
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count;
    const o = { n: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(o, { n: end, duration: 1.8, ease: 'power3.out', onUpdate: () => (el.textContent = String(Math.round(o.n))) }) });
  });

  // The red line over the method and the education lists fills as they pass.
  $$('[data-method], [data-edu]').forEach((el) => gsap.fromTo(el, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'top 35%', scrub: 0.6 } }));

  // Ribbons are drawn as their section arrives; the large outlined figures drift.
  $$('.cta [data-ribbon]').forEach((p) => gsap.fromTo(p, { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: { trigger: p.closest('section'), start: 'top 80%', end: 'bottom bottom', scrub: 0.8 } }));
  $$('[data-drift]').forEach((el) => gsap.fromTo(el, { xPercent: 8 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true } }));
}

/* ---------- the opening screen ---------- */
function hero(ready) {
  const el = $('[data-hero]');
  if (!el) return;
  const svg = $('[data-balance]', el);
  const arch = $('[data-b-arch]', svg);
  const column = $('[data-b-column]', svg);
  const gavel = $('[data-b-gavel]', svg);
  const rings = $$('[data-draw]', svg);
  const ribbon = $('[data-ribbon]', el);
  gsap.set(gavel, { svgOrigin: '12.3 44.8' }); // the end of the handle, in the drawing's outer coordinates: the gavel swings from there
  gsap.set([arch, column, gavel], { opacity: 0 });
  gsap.set(rings, { drawSVG: '0%' });
  gsap.set(ribbon, { drawSVG: '0%' });
  gsap.set('[data-spin]', { opacity: 0 });

  // The gavel lifts and comes down on the column; the column gives a little under the blow.
  const strike = () =>
    gsap
      .timeline()
      .to(gavel, { rotation: -20, duration: 0.9, ease: 'power2.out' })
      .to(gavel, { rotation: 7, duration: 0.22, ease: 'power3.in' })
      .to(column, { y: 1.4, duration: 0.08, ease: 'power1.out' })
      .to(svg, { scale: 1.015, duration: 0.08, transformOrigin: '50% 50%' }, '<')
      .to(column, { y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
      .to(svg, { scale: 1, duration: 0.6 }, '<')
      .to(gavel, { rotation: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' }, '<');
  let idle = null;
  const beat = () => (idle = gsap.delayedCall(4.5, () => (strike(), beat())));

  ready.then(() => {
    const tl = gsap.timeline({ onComplete: beat });
    tl.to($$('.hero-title .ln > span', el), { y: 0, duration: 1.4, stagger: 0.12 }, 0)
      .to($$('[data-hero-fade]', el), { opacity: 1, duration: 1.2, stagger: 0.1 }, 0.45)
      .to(rings, { drawSVG: '100%', duration: 2, ease: 'power2.inOut', stagger: 0.2 }, 0.1)
      .fromTo(arch, { opacity: 0, scale: 0.92, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: 1.3 }, 0.3)
      .fromTo(column, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.2 }, 0.55)
      .fromTo(gavel, { opacity: 0, rotation: -38 }, { opacity: 1, rotation: -20, duration: 0.8 }, 0.9)
      .to(gavel, { rotation: 7, duration: 0.22, ease: 'power3.in' }, 1.75)
      .to(column, { y: 1.4, duration: 0.08 }, 1.97)
      .to(column, { y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' }, 2.05)
      .to(gavel, { rotation: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' }, 2.05)
      .to('[data-spin]', { opacity: 1, duration: 1.4 }, 0.9)
      .to(ribbon, { drawSVG: '100%', duration: 2.6, ease: 'power2.inOut' }, 0.3);
  });

  // The ring of words turns slowly, and a little faster while the page is moving.
  const spin = gsap.to('[data-spin]', { rotation: 360, svgOrigin: '50 50', duration: 60, ease: 'none', repeat: -1 });
  gsap.ticker.add(() => spin.timeScale(1 + Math.min(Math.abs(velocity) / 6, 8)));

  if (fine) {
    // The drawing leans towards the pointer, and a click on it brings the gavel down.
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(svg, { x: x * 22, y: y * 16, duration: 1.4, ease: 'power3.out', overwrite: 'auto' });
    });
    el.addEventListener('pointerleave', () => gsap.to(svg, { x: 0, y: 0, duration: 1.4, overwrite: 'auto' }));
    svg.addEventListener('click', () => (idle?.kill(), strike(), beat()));
  }
  // As the opening screen leaves, the drawing sinks and the copy rises at different speeds.
  gsap.to('.hero-art', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-copy', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- photographs: uncovered as they arrive, drifting as they pass ---------- */
function photos(ready) {
  $$('[data-reveal]').forEach((box) => {
    const pic = $('img', box);
    gsap.set(pic, { scale: 1.3 });
    ScrollTrigger.create({
      trigger: box,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(box, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
        gsap.to(pic, { scale: 1.12, duration: 2, ease: 'expo.out' });
      },
    });
  });
  $$('[data-parallax]').forEach((pic) => gsap.fromTo(pic, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: pic.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('[data-phero-photo], [data-hero-photo]').forEach((pic) => {
    gsap.set(pic, { scale: 1.22, opacity: 0 });
    ready.then(() => gsap.to(pic, { scale: 1.04, opacity: 1, duration: 2.6, ease: 'power3.out' }));
    gsap.to(pic.parentElement, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: pic.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  });

  // The row of event announcements can be dragged sideways with the mouse.
  $$('[data-drag]').forEach((el) => {
    let down = false;
    let x0 = 0;
    let s0 = 0;
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      x0 = e.clientX;
      s0 = el.scrollLeft;
      el.classList.add('is-drag');
    });
    addEventListener('pointermove', (e) => down && (el.scrollLeft = s0 - (e.clientX - x0)));
    addEventListener('pointerup', () => ((down = false), el.classList.remove('is-drag')));
  });

  // The fields of law: the photograph beside the list changes with the row under the pointer, or the row in view.
  const show = $('[data-show]');
  if (!show) return;
  const pics = $$('[data-show-img]', show);
  const n = $('[data-show-n]', show);
  const c = $('[data-show-c]', show);
  const t = $('[data-show-t]', show);
  const rows = $$('[data-area]', show);
  let on = 0;
  let z = 2;
  const go = (i) => {
    if (i === on) return;
    const down = i > on;
    on = i;
    rows.forEach((r, k) => r.classList.toggle('is-on', k === i));
    const pic = pics[i];
    pic.style.zIndex = ++z;
    gsap.fromTo(pic, { clipPath: down ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', scale: 1.25 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1, ease: 'expo.out', overwrite: true });
    const label = String(i + 1).padStart(2, '0');
    n.textContent = c.textContent = label;
    t.textContent = rows[i].querySelector('.area-t').textContent;
    gsap.fromTo([n, t], { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.05, overwrite: true });
  };
  rows[0].classList.add('is-on');
  rows.forEach((r, i) => {
    r.addEventListener('pointerenter', () => go(i));
    r.addEventListener('focus', () => go(i));
    ScrollTrigger.create({ trigger: r, start: 'top 55%', end: 'bottom 55%', onToggle: (st) => st.isActive && go(i) });
  });
}

/* ---------- bands of moving words ---------- */
function marquees() {
  $$('[data-marquee]').forEach((track) => {
    const dir = +track.dataset.marquee || 1;
    const half = () => track.scrollWidth / 2;
    let x = dir > 0 ? 0 : -half();
    gsap.ticker.add((_, dt) => {
      const speed = (0.045 + Math.min(Math.abs(velocity), 40) * 0.012) * dt * dir;
      x -= speed;
      const h = half();
      if (x <= -h) x += h;
      if (x > 0) x -= h;
      track.style.transform = `translate3d(${x}px,0,0)`;
    });
  });
}

/* ---------- six jurisdictions: the cards travel sideways while the section is held ---------- */
function juris() {
  const sec = $('[data-juris]');
  if (!sec) return;
  const track = $('[data-juris-track]', sec);
  const bar = $('[data-juris-bar]', sec);
  gsap.matchMedia().add('(min-width: 1001px)', () => {
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap
      .timeline({ scrollTrigger: { trigger: sec, start: 'center center', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } })
      .to(track, { x: () => -dist(), ease: 'none' }, 0)
      .to(bar, { scaleX: 1, ease: 'none' }, 0);
  });
}

/* ---------- pointer details: the practice preview, magnetic buttons, the ring cursor, the tilting card ---------- */
function pointer() {
  if (!fine || reduced) return;
  const cur = $('[data-cursor]');
  const cx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' });
  const cy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    cx(e.clientX);
    cy(e.clientY);
    cur.classList.toggle('is-link', !!e.target.closest?.('a, button, summary, input, select, textarea'));
  });

  $$('[data-magnet]').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.6, overwrite: 'auto' });
    });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' }));
  });

  $$('[data-tilt]').forEach((card) => {
    gsap.set(card, { transformPerspective: 900 });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      gsap.to(card, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 14, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 12, duration: 0.8, overwrite: 'auto' });
    });
    card.addEventListener('pointerleave', () => gsap.to(card, { rotationX: 0, rotationY: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' }));
  });
}

/* ---------- disclaimer ---------- */
function disclaimer(ready) {
  const box = $('[data-disclaimer]');
  const key = 'as-agree';
  let agreed = false;
  try {
    agreed = localStorage.getItem(key) === '1';
  } catch {}
  const open = () => {
    box.hidden = false;
    lenis?.stop();
    gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    gsap.fromTo($('.dc-card', box), { y: 40 }, { y: 0, duration: 0.8 });
    $('[data-disclaimer-agree]', box).focus({ preventScroll: true });
  };
  $('[data-disclaimer-agree]', box).addEventListener('click', () => {
    try {
      localStorage.setItem(key, '1');
    } catch {}
    gsap.to(box, { opacity: 0, duration: 0.35, onComplete: () => ((box.hidden = true), lenis?.start()) });
  });
  $$('[data-disclaimer-open]').forEach((b) => b.addEventListener('click', open));
  if (!agreed) ready.then(() => setTimeout(open, 900));
}

/* ---------- contact form ---------- */
function form() {
  const f = $('[data-form]');
  if (!f) return;
  const status = $('[data-form-status]', f);
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = $$('[required]', f);
    fields.forEach((i) => i.classList.toggle('invalid', !i.value.trim()));
    const bad = fields.find((i) => !i.value.trim());
    if (bad) {
      status.textContent = 'Please fill in your name, mobile number and a short note.';
      return bad.focus();
    }
    const d = Object.fromEntries(new FormData(f));
    const text = `Name: ${d.name}\nMobile: ${d.phone}\nEmail: ${d.email || '-'}\nField of law: ${d.area}\n\n${d.message}`;
    if (site.formEndpoint) {
      status.textContent = 'Sending…';
      try {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error(r.status);
        f.reset();
        status.textContent = 'Thank you. Your note has reached the office.';
      } catch {
        status.textContent = 'The note could not be sent. Please try again in a moment.';
      }
    } else {
      location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${d.area}`)}&body=${encodeURIComponent(text)}`;
      status.textContent = 'Your email app has opened with the note ready to send.';
    }
  });
}

/* ---------- boot ---------- */
async function boot() {
  transitions();
  header();
  const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1800))]);
  const ready = intro();
  form();
  disclaimer(ready);
  await fonts;
  if (!reduced) {
    juris(); // the held section is set up before the triggers below it
    hero(ready);
    reveals(ready);
    photos(ready);
    marquees();
    pointer();
  } else {
    root.classList.remove('js');
  }
  brand(ready);
  ScrollTrigger.refresh();
}
boot();
