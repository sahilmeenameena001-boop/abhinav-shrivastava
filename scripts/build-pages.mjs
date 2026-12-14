// Generates every HTML page from src/content.mjs. Run: npm run pages
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { site, nav, hero, statement, practice, jurisdictions, forums, forumsNote, profile, glance, education, memberships, recognition, seniors, figures, method, faqs, declaration, disclaimer, credits, events } from '../src/content.mjs';
import { MARK, MARK_VIEWBOX, PARTS, NAME, NAME_VIEWBOX, STAGE_VIEWBOX, STAGE_MARK, STAGE_NAME, BRAND_VIEWBOX, BRAND_MARK } from '../src/marks.js';

const ROOT = join(import.meta.dirname, '..');
const YEAR = new Date().getFullYear();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const tel = (p) => p.replace(/[^\d+]/g, '').replace(/^0/, '+91');
const arrow = '<svg class="arr" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const btn = (label, href, cls = '') => `<a class="btn ${cls}" href="${href}" data-magnet><span class="btn-bg"></span><span class="btn-t">${esc(label)}</span>${arrow}</a>`;
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const count = NUM[practice.length] || String(practice.length);
const cap = (w) => w[0].toUpperCase() + w.slice(1);
// A photograph from public/images, in two sizes.
const img = (name, { cls = '', sizes = '100vw', pos = '', eager = false, alt = '', attr = '', one = false } = {}) =>
  `<img${cls ? ` class="${cls}"` : ''} src="/images/${name}-lg.webp" ${one ? '' : `srcset="/images/${name}-sm.webp 800w, /images/${name}-lg.webp 1600w" sizes="${sizes}"`} alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${pos ? ` style="object-position:${pos}"` : ''}${attr ? ` ${attr}` : ''}>`;
const tag = (n, label) => `<p class="tag" data-rise><span>${pad(n)}</span><i></i>${esc(label)}</p>`;

// Legal procedures are written as proper nouns across the site (Bail, Appeal, Writ Petition...).
// Longest phrase first, so "Special Leave Petition" wins over "Petition".
const CHANGED = new Set();
const PROCEDURES = [
  'special leave petitions', 'special leave petition', 'special leave to appeal', 'special leave', 'civil appeals', 'criminal appeals', 'statutory appeals', 'tax appeals', 'first and second appeals', 'appeals', 'appeal',
  'transfer petitions', 'transfer petition', 'review petitions', 'review petition', 'curative petitions', 'curative petition', 'contempt petitions', 'writ petitions', 'writ petition', 'writs', 'writ',
  'public interest litigation', 'commercial litigation', 'civil litigation', 'litigation', 'petitions', 'petition', 'commercial suits', 'suits', 'suit',
  'anticipatory bail', 'regular bail', 'bail', 'quashing', 'trials', 'trial', 'conviction', 'acquittal', 'sentence', 'pleadings', 'pleading', 'hearing', 'review', 'contempt', 'execution', 'limitation',
  'arbitration', 'mediation', 'injunction', 'specific performance', 'partition', 'interim relief', 'interim maintenance', 'maintenance', 'alimony', 'custody', 'guardianship', 'divorce', 'judicial separation', 'mutual consent', 'domestic violence',
  'service matters', 'notices', 'notice', 'assessments', 'assessment', 'reassessment', 'disciplinary inquiries', 'legal notice',
  'judgments', 'judgment', 'orders', 'order', 'decrees', 'decree', 'awards', 'award', 'proceedings', 'disputes', 'dispute', 'jurisdictions', 'jurisdiction', 'declaration', 'recovery', 'succession', 'possession', 'suspension',
  'evidence', 'proof', 'admissibility', 'damages', 'remedies', 'insolvency', 'claims', 'claim', 'defences', 'challenges', 'challenge', 'reference', 'penalty', 'demand', 'refund', 'visitation', 'licensing',
  'enforcement', 'registration', 'oppositions', 'opposition', 'objections', 'complaints', 'complaint', 'defence', 'prosecution', 'representation', 'settlement', 'dismissal', 'retrenchment', 'termination', 'filing', 'drafting', 'applications', 'application', 'transfer', 'infringement', 'passing off',
].sort((a, b) => b.length - a.length);
// Same spelling, not the procedure: "put in order", "want to challenge".
const NOT_NOUN = [[/^orders?$/i, /\bin\s+$/i], [/^(challenge|claim|award|demand|order)$/i, /\bto\s+$/i]];
const SMALL = new Set(['and', 'of', 'in', 'the', 'to', 'for', 'on', 'under']);
const proper = (m) => m.replace(/[A-Za-z]+/g, (w, i) => (i > 0 && SMALL.has(w.toLowerCase()) ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1)));
const PROC_RE = new RegExp(String.raw`(?<![\w-])(` + PROCEDURES.map((x) => x.replace(/ /g, String.raw`\s+`)).join('|') + String.raw`)(?![\w-])`, 'gi');
// Visible text in <body> only: never tags, attributes, scripts or SVG. Text wrapped in V(...) is left as written.
const V = (html) => `<!--v-->${html}<!--/v-->`;
function capitaliseProcedures(html) {
  const at = html.indexOf('<body');
  let skip = 0;
  const body = html
    .slice(at)
    .split(/(<!--v-->[\s\S]*?<!--\/v-->)/)
    .map((chunk) =>
      chunk.startsWith('<!--v-->')
        ? chunk.slice(8, -9)
        : chunk
            .split(/(<[^>]+>)/)
            .map((part) => {
              if (part.startsWith('<')) {
                if (/^<(script|style|svg)\b/i.test(part) && !part.endsWith('/>')) skip++;
                else if (/^<\/(script|style|svg)>/i.test(part)) skip = Math.max(0, skip - 1);
                return part;
              }
              return skip ? part : part.replace(PROC_RE, (m, _g, at, str) => { if (NOT_NOUN.some(([w, before]) => w.test(m) && before.test(str.slice(0, at)))) return m; const r = proper(m); if (r !== m) CHANGED.add(`${m} > ${r}`); return r; });
            })
            .join('')
    );
  return html.slice(0, at) + body.join('');
}

/* ---------- the logo (drawn by scripts/make-logo.py) ---------- */
const sprite = `<svg class="sprite" width="0" height="0" aria-hidden="true"><defs><symbol id="mk" viewBox="${MARK_VIEWBOX}"><path d="${MARK}"/><path class="mk-pans" d="${PARTS.pans}"/></symbol></defs></svg>`;
const mark = (cls = '') => `<svg class="mk ${cls}" viewBox="${MARK_VIEWBOX}" aria-hidden="true"><use href="#mk"/></svg>`;
const wordmark = (cls = '') => `<svg class="wm ${cls}" viewBox="${NAME_VIEWBOX}" aria-hidden="true">${NAME.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
// One path that morphs between the mark and the name (see src/main.js).
const stage = (cls, start, attr) => `<svg class="stage ${cls}" viewBox="${STAGE_VIEWBOX}" role="img" aria-label="${esc(site.name)}"><path ${attr} d="${start === 'mark' ? STAGE_MARK : STAGE_NAME}"/></svg>`;

// The mark at full size for the opening screen: each part is its own element so the balance can move.
const balance = () => `
<svg class="balance" viewBox="-60 -60 220 220" aria-hidden="true" data-balance>
  <defs><path id="ring-path" d="M50 -46a96 96 0 1 1 -0.01 0"/></defs>
  <circle class="b-ring" cx="50" cy="50" r="104" data-draw/>
  <circle class="b-ring b-ring-2" cx="50" cy="50" r="86" data-draw/>
  <g class="b-text" data-spin><text><textPath href="#ring-path" startOffset="0">${esc(site.role.toUpperCase())} · ${esc(site.court.toUpperCase())} · ${esc(site.city.toUpperCase())} · SINCE ${site.since} · </textPath></text></g>
  <g class="b-letter" data-b-letter><path d="${PARTS.thin}"/><path d="${PARTS.thick}"/><path d="${PARTS.feet}"/><path d="${PARTS.pivot}"/></g>
  <g class="b-arm" data-b-arm>
    <path d="${PARTS.beam}"/>
    <g class="b-pan" data-b-pan="l"><path d="M10.6 52H11.6V66H10.6Z"/><path class="b-bowl" d="M2.1 66L20.1 66A9 7.5 0 0 1 2.1 66Z"/></g>
    <g class="b-pan" data-b-pan="r"><path d="M88.4 52H89.4V66H88.4Z"/><path class="b-bowl" d="M79.9 66L97.9 66A9 7.5 0 0 1 79.9 66Z"/></g>
  </g>
</svg>`;

/* ---------- shared chrome ---------- */
const head = ({ title, description, path }) => `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#12100e">
<link rel="canonical" href="${site.url}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/src/style.css">
<script>(function(d){var c=d.documentElement.classList;c.add('js');try{if(!sessionStorage.getItem('as-seen'))c.add('first');if(sessionStorage.getItem('as-leave'))c.add('arriving')}catch(e){}setTimeout(function(){if(!window.__as)c.remove('js','first','arriving')},6000)})(document)</script>
</head>`;

const header = (path) => `${sprite}
<div class="loader" aria-hidden="true"><div class="loader-in">${stage('loader-stage', 'mark', 'data-morph-in')}<i class="loader-line"></i><p class="loader-role">${esc(site.role)} <b>·</b> ${esc(site.court)}</p></div></div>
<div class="veil" aria-hidden="true">${mark('veil-mark')}</div>
<a class="skip" href="#main">Skip to content</a>
<header class="header" data-header>
  <a class="brand" href="/" aria-label="${esc(site.name)}, home" data-brand><svg class="stage brand-stage" viewBox="${BRAND_VIEWBOX}" role="img" aria-label="${esc(site.name)}"><path data-morph-brand d="${BRAND_MARK}"/></svg></a>
  <nav class="nav" aria-label="Main">
    ${nav.map((n) => `<a href="${n.href}"${n.href === path || (n.href !== '/' && path.startsWith(n.href)) ? ' aria-current="page"' : ''}><span>${esc(n.label)}</span></a>`).join('')}
  </nav>
  <a class="header-call" href="tel:${tel(site.phone)}"><i></i>${esc(site.phone)}</a>
  <button class="burger" type="button" aria-label="Menu" aria-expanded="false" data-burger><i></i><i></i></button>
</header>
<div class="menu" data-menu hidden data-lenis-prevent>
  <nav aria-label="Mobile">${nav.map((n, i) => `<a href="${n.href}"><small>${pad(i + 1)}</small>${esc(n.label)}</a>`).join('')}</nav>
  <div class="menu-foot"><a href="tel:${tel(site.phone)}">${esc(site.phone)}</a><a href="mailto:${site.email}">${esc(site.email)}</a></div>
</div>`;

const cta = () => `
<section class="cta ink">
  <div class="cta-photo" aria-hidden="true">${img('supreme-court', { pos: '50% 30%', attr: 'data-parallax' })}</div>
  <div class="cta-ribbon" aria-hidden="true"><svg viewBox="0 0 1440 300" preserveAspectRatio="none"><path data-ribbon d="M-20 210C240 60 420 290 720 160S1220 20 1460 130"/></svg></div>
  <div class="wrap cta-in">
    <p class="tag tag-light" data-rise><span>—</span><i></i>Contact</p>
    <h2 class="cta-title" data-split>Bring the <em>brief.</em></h2>
    <p class="cta-lead" data-rise>Send the judgment or order and its date. The papers are read before a view is given.</p>
    <div class="cta-row" data-rise>${btn('Contact the office', '/contact/', 'btn-red')}<a class="link" href="tel:${tel(site.phone)}">${esc(site.phone)}</a></div>
  </div>
</section>`;

const footer = () => `
<footer class="footer ink">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        ${stage('footer-stage', 'name', 'data-morph-loop')}
        <p>${esc(site.role)}<br>${esc(site.court)}</p>
      </div>
      <nav class="footer-col" aria-label="Footer"><p class="footer-h">Site</p>${nav.map((n) => `<a href="${n.href}">${esc(n.label)}</a>`).join('')}</nav>
      <nav class="footer-col" aria-label="Practice areas"><p class="footer-h">Practice</p>${practice.map((p) => `<a href="/practice/${p.slug}/">${esc(p.title)}</a>`).join('')}</nav>
      <div class="footer-col"><p class="footer-h">Office</p><a href="tel:${tel(site.phone)}">${esc(site.phone)}</a><a href="tel:${tel(site.landline)}">${esc(site.landline)}</a><a href="mailto:${site.email}">${esc(site.email)}</a><span>${esc(site.address)}</span></div>
    </div>
    <p class="footer-decl">${esc(declaration)}</p>
    <p class="footer-credits">Photographs: ${credits.map(esc).join(' ')}</p>
    <div class="footer-bottom">
      <p>© ${YEAR} ${esc(site.name)}</p>
      <p class="footer-social">${site.social.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(l)}</a>`).join('')}</p>
      <p><button type="button" class="text-btn" data-disclaimer-open>Disclaimer</button></p>
      <button type="button" class="to-top" data-to-top aria-label="Back to top">${arrow}</button>
    </div>
  </div>
</footer>
<div class="disclaimer" data-disclaimer data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="dc-title" hidden>
  <div class="dc-card">
    <div class="dc-body" data-lenis-prevent>
      ${mark('dc-mark')}
      <h2 id="dc-title">Disclaimer</h2>
      ${disclaimer.map((t) => `<p>${esc(t)}</p>`).join('')}
    </div>
    <div class="dc-foot"><button type="button" class="btn btn-red" data-disclaimer-agree><span class="btn-bg"></span><span class="btn-t">I agree, enter the site</span>${arrow}</button><a class="dc-exit" href="https://www.google.com/">Leave</a></div>
  </div>
</div>`;

const page = (meta, body) => capitaliseProcedures(`${head(meta)}
<body data-page="${meta.id}">
${header(meta.path)}
<main id="main">
${body}
</main>
${footer()}
<div class="cursor" aria-hidden="true" data-cursor><span></span></div>
<script type="module" src="/src/main.js"></script>
</body>
</html>
`);

const phero = ({ crumbs, title, lead, n, photo, pos }) => `
<section class="phero ink${photo ? ' has-photo' : ''}">
  ${photo ? `<div class="phero-photo" aria-hidden="true">${img(photo, { eager: true, pos, attr: 'data-phero-photo' })}</div>` : ''}
  <span class="phero-n" aria-hidden="true" data-drift>${n}</span>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb" data-fade>${crumbs.map((c) => (c.href ? `<a href="${c.href}">${esc(c.label)}</a>` : `<span>${esc(c.label)}</span>`)).join('<i>/</i>')}</nav>
    <h1 class="phero-title" data-split data-split-now>${title}</h1>
    ${lead ? `<p class="phero-lead" data-fade>${esc(lead)}</p>` : ''}
  </div>
  <i class="phero-line" data-line></i>
</section>`;

// Home: the list of fields beside a tall photograph that changes with the row in view.
const areaShow = () => `
<div class="show" data-show>
  <ol class="areas">
    ${practice
      .map(
        (p, i) => `<li class="area-row" data-rise>
      <a href="/practice/${p.slug}/" data-area="${i}">
        <span class="area-n">${pad(i + 1)}</span>
        <span class="area-thumb">${img(p.img, { sizes: '90px', pos: p.pos })}</span>
        <span class="area-body"><span class="area-t">${esc(p.title)}</span><span class="area-d">${esc(p.short)}</span></span>
        <span class="area-go">${arrow}</span>
      </a>
    </li>`
      )
      .join('\n    ')}
  </ol>
  <div class="show-side" aria-hidden="true">
    <div class="show-frame">
      ${practice.map((p, i) => img(p.img, { sizes: '(max-width: 1000px) 1px, 40vw', pos: p.pos, cls: i ? '' : 'is-on', attr: `data-show-img="${i}"` })).join('')}
      <p class="show-cap"><span data-show-n>01</span><i></i><b data-show-t>${esc(practice[0].title)}</b></p>
      <span class="show-count"><b data-show-c>01</b> / ${pad(practice.length)}</span>
    </div>
  </div>
</div>`;

// Practice page: every field as a photograph card.
const areaCards = () => `
<ul class="cards">
  ${practice
    .map(
      (p, i) => `<li data-rise><a class="card" href="/practice/${p.slug}/">
    <span class="card-img">${img(p.img, { sizes: '(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw', pos: p.pos })}</span>
    <span class="card-n">${pad(i + 1)}</span>
    <span class="card-b"><b class="card-t">${esc(p.title)}</b><span class="card-d">${esc(p.short)}</span></span>
    <span class="card-go">${arrow}</span>
  </a></li>`
    )
    .join('\n  ')}
  <li data-rise><a class="card card-ask" href="/contact/"><span class="card-b"><b class="card-t">A matter that is <em>not listed?</em></b><span class="card-d">Write to the office with the order or notice and its date.</span></span><span class="card-go">${arrow}</span></a></li>
</ul>`;

const forumList = () => `
<ol class="forums">
  ${forums.map(([t, d], i) => `<li data-rise><span>${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n  ')}
</ol>
<p class="forums-note" data-rise>${esc(forumsNote)}</p>`;

/* ---------- pages ---------- */
const home = () =>
  page(
    { id: 'home', path: '/', title: `${site.name} | ${site.role}, ${site.court}`, description: `${site.name} is an ${site.role} of the ${site.court}, in independent practice in ${site.city} since ${site.since}. Constitutional, criminal, commercial, civil, family, property and tax matters.` },
    `
<section class="hero ink" data-hero>
  <div class="hero-photo" aria-hidden="true">${img('supreme-court', { eager: true, pos: '62% 40%', attr: 'data-hero-photo' })}</div>
  <div class="hero-ribbon" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="none"><path data-ribbon d="M-40 640C200 520 330 820 620 690S930 300 1180 420s220 300 320 250"/></svg></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="hero-eyebrow" data-hero-fade><i></i>${esc(site.role)} <b>·</b> ${esc(site.court)}</p>
      <h1 class="hero-title" aria-label="${esc(site.name)}">
        <span class="ln"><span>Abhinav</span></span>
        <span class="ln"><span><em>Shrivastava</em></span></span>
      </h1>
      <p class="hero-lead" data-hero-fade>${esc(hero.lead)}</p>
      <div class="hero-cta" data-hero-fade>${btn('The practice', '/practice/', 'btn-red')}<a class="link" href="/profile/">Read the profile</a></div>
    </div>
    <div class="hero-art">${balance()}</div>
  </div>
  <div class="wrap hero-foot" data-hero-fade>
    <span>In practice since ${site.since}</span><span>${esc(site.city)}</span><span>Bar Council of Delhi · ${esc(site.enrolment)}</span><span class="hero-scroll">Scroll<i></i></span>
  </div>
</section>

<section class="band" aria-label="Jurisdictions of the Supreme Court">
  <div class="band-track" data-marquee>${[0, 1].map(() => `<p>${jurisdictions.map(([t]) => `<span>${esc(t)}</span><i>§</i>`).join('')}</p>`).join('')}</div>
</section>

<section class="statement">
  <div class="wrap statement-grid">
    <div>
      ${tag(1, 'Approach')}
      <p class="statement-text" data-scrub>${esc(statement)}</p>
    </div>
    <figure class="statement-fig">
      <div class="ph" data-reveal>${img('preamble', { sizes: '(max-width: 1000px) 70vw, 30vw', pos: '50% 0%', alt: 'The Preamble page of the Constitution of India', attr: 'data-parallax' })}</div>
      <figcaption>The Constitution of India <i>·</i> Preamble</figcaption>
    </figure>
  </div>
</section>

<section class="practice-sec">
  <div class="wrap">
    <header class="sec-head">
      ${tag(2, 'Practice')}
      <h2 data-split>${cap(count)} fields of law,<br><em>one standard of work.</em></h2>
    </header>
    ${areaShow()}
  </div>
</section>

<section class="juris ink" data-juris>
  <div class="juris-head wrap">
    ${tag(3, 'Supreme Court of India').replace('class="tag"', 'class="tag tag-light"')}
    <h2 data-split>Six jurisdictions,<br><em>one court.</em></h2>
    <p data-rise>The practice covers every jurisdiction the Constitution gives the Supreme Court.</p>
  </div>
  <div class="juris-track" data-juris-track>
    ${jurisdictions.map(([t, a, d], i) => `<article class="juris-card"><span class="juris-n">${pad(i + 1)}</span><p class="juris-art">${esc(a)}</p><h3>${esc(t)}</h3><p class="juris-d">${esc(d)}</p></article>`).join('\n    ')}
  </div>
  <div class="juris-bar" aria-hidden="true"><i data-juris-bar></i></div>
</section>

<section class="about-sec">
  <div class="wrap about-grid">
    <div class="about-copy">
      ${tag(4, 'The advocate')}
      <h2 data-split>Independent counsel,<br><em>on the record.</em></h2>
      <p data-rise>${esc(profile.lead)}</p>
      <p data-rise>${esc(profile.body[1])}</p>
      <div data-rise>${btn('Read the profile', '/profile/', 'btn-dark')}</div>
    </div>
    <div class="about-side">
    <figure class="about-fig"><div class="ph" data-reveal>${img('portrait', { sizes: '(max-width: 1000px) 80vw, 34vw', pos: '50% 20%', alt: `${site.name}, ${site.role}`, attr: 'data-parallax' })}</div><figcaption>${esc(site.name)} <i>·</i> ${esc(site.role)}</figcaption></figure>
    <ul class="figures">
      ${figures.map(([n, l, count]) => `<li data-rise><b ${count ? `data-count="${n}"` : ''}>${count ? '0' : n}</b><span>${esc(l)}</span></li>`).join('\n      ')}
    </ul>
    </div>
  </div>
</section>

<section class="shelf ink" aria-label="In practice since ${site.since}">
  <div class="shelf-photo" aria-hidden="true">${img('library', { pos: '50% 50%', attr: 'data-parallax' })}</div>
  <div class="wrap"><p class="shelf-t" data-split>On the record <em>since ${site.since}.</em></p></div>
</section>

<section class="method-sec">
  <div class="wrap">
    <header class="sec-head">
      ${tag(5, 'Method')}
      <h2 data-split>How a matter moves<br><em>through the office.</em></h2>
    </header>
    <ol class="method" data-method>
      ${method.map(([t, d], i) => `<li data-rise><span>${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="forums-sec">
  <div class="wrap forums-grid">
    <header class="sec-head">
      ${tag(6, 'Courts')}
      <h2 data-split>Where he <em>appears.</em></h2>
    </header>
    <div>${forumList()}</div>
  </div>
</section>
${cta()}`
  );

const profilePage = () =>
  page(
    { id: 'profile', path: '/profile/', title: `Profile | ${site.name}, ${site.role}`, description: `${site.name} is an ${site.role} of the ${site.court}, enrolled with the Bar Council of Delhi in ${site.since} and in independent practice in ${site.city}.` },
    `${phero({ n: 'A', photo: 'library', pos: '50% 40%', crumbs: [{ label: 'Home', href: '/' }, { label: 'Profile' }], title: `Counsel, <em>on the record.</em>`, lead: `${site.role} of the ${site.court}. In independent practice in ${site.city} since ${site.since}.` })}

<section class="bio">
  <div class="wrap bio-grid">
    <aside class="bio-side">
      <figure class="bio-card" data-tilt><div class="ph" data-reveal>${img('portrait', { sizes: '(max-width: 1000px) 100vw, 36vw', pos: '50% 18%', alt: `${site.name}, ${site.role}`, eager: true })}</div><figcaption>${mark('bio-mark')}<p>${esc(site.name)}</p><span>${esc(site.role)}</span></figcaption></figure>
      <dl class="glance" data-rise>${glance.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </aside>
    <div class="bio-copy">
      ${tag(1, 'Profile')}
      <p class="bio-lead" data-rise>${esc(profile.lead)}</p>
      ${profile.body.map((t) => `<p data-rise>${esc(t)}</p>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="chamber">
  <div class="wrap chamber-grid">
    <header class="sec-head">
      ${tag(2, 'The office')}
      <h2 data-split>One counsel,<br><em>and the office behind him.</em></h2>
      <p data-rise>He practises alone. The office keeps the files, the dates and the registry work in order, and can be reached ${esc(site.hours)}.</p>
    </header>
    <figure class="chamber-fig"><div class="ph" data-reveal>${img('chamber', { sizes: '(max-width: 1000px) 100vw, 55vw', pos: '50% 30%', alt: `${site.name} with the office team`, attr: 'data-parallax' })}</div><figcaption>${esc(site.name)} with the office team</figcaption></figure>
  </div>
</section>

<section class="seniors ink" aria-label="Senior Advocates he has briefed">
  <div class="wrap">${tag(3, 'At the Bar').replace('class="tag"', 'class="tag tag-light"')}<p class="seniors-lead" data-rise>Senior Advocates he has briefed and worked alongside in the Supreme Court.</p></div>
  <div class="band-track seniors-track" data-marquee>${[0, 1].map(() => `<p>${seniors.map((s) => `<span>${esc(s)}</span><i>·</i>`).join('')}</p>`).join('')}</div>
  <div class="band-track seniors-track seniors-track-2" data-marquee="-1">${[0, 1].map(() => `<p>${[...seniors].reverse().map((s) => `<span>${esc(s)}</span><i>·</i>`).join('')}</p>`).join('')}</div>
</section>

<section class="edu">
  <div class="wrap">
    <header class="sec-head">
      ${tag(4, 'Education')}
      <h2 data-split>Pune, then <em>Bengaluru.</em></h2>
    </header>
    <ol class="edu-list" data-edu>
      ${education.map(([k, t, d], i) => `<li data-rise><span class="edu-k">${pad(i + 1)} · ${esc(k)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="members">
  <div class="wrap members-grid">
    <header class="sec-head">
      ${tag(5, 'Memberships')}
      <h2 data-split>Bar associations<br><em>and councils.</em></h2>
    </header>
    <ul class="members-list">
      ${memberships.map((m, i) => `<li data-rise><span>${pad(i + 1)}</span>${esc(m)}</li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="events">
  <div class="wrap">
    <header class="sec-head">
      ${tag(6, 'Talks and events')}
      <h2 data-split>At the lectern,<br><em>and on the bench of a moot.</em></h2>
    </header>
  </div>
  <div class="events-track" data-lenis-prevent data-drag>
    ${events.map(([d, t, h], i) => `<figure class="event" data-rise><div class="event-img">${img(`event-${i + 1}`, { one: true, alt: `Announcement: ${t}` })}</div><figcaption><span>${esc(d)}</span><b>${esc(t)}</b><small>${esc(h)}</small></figcaption></figure>`).join('\n    ')}
  </div>
</section>

<section class="recog ink">
  <div class="wrap">
    <header class="sec-head">
      ${tag(7, 'Recognition').replace('class="tag"', 'class="tag tag-light"')}
      <h2 data-split>From the moot court<br><em>to the Bar.</em></h2>
    </header>
    <ol class="recog-list">
      ${recognition.map(([y, t, d]) => `<li data-rise><span>${esc(y)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>
${cta()}`
  );

const practiceIndex = () =>
  page(
    { id: 'practice', path: '/practice/', title: `Practice | ${site.name}`, description: `Practice areas of ${site.name}, ${site.role}: ${practice.map((p) => p.title).join(', ')}.` },
    `${phero({ n: '§', photo: 'supreme-court', pos: '50% 35%', crumbs: [{ label: 'Home', href: '/' }, { label: 'Practice' }], title: `The practice, <em>in ${count} fields.</em>`, lead: 'Litigation across every jurisdiction of the Supreme Court of India, and before the High Courts and the District Courts.' })}

<section class="practice-sec practice-page">
  <div class="wrap">
    ${tag(1, 'Fields of law')}
    ${areaCards()}
  </div>
</section>

<section class="juris-list-sec">
  <div class="wrap">
    <header class="sec-head">
      ${tag(2, 'Supreme Court of India')}
      <h2 data-split>Six jurisdictions,<br><em>one court.</em></h2>
    </header>
    <ol class="juris-list">
      ${jurisdictions.map(([t, a, d], i) => `<li data-rise><span>${pad(i + 1)}</span><h3>${esc(t)}</h3><em>${esc(a)}</em><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="forums-sec">
  <div class="wrap forums-grid">
    <header class="sec-head">
      ${tag(3, 'Courts')}
      <h2 data-split>Where he <em>appears.</em></h2>
    </header>
    <div>${forumList()}</div>
  </div>
</section>
${cta()}`
  );

const practicePage = (p, i) => {
  const next = practice[(i + 1) % practice.length];
  const words = p.title.split(' ');
  const last = words.pop();
  return page(
    { id: 'area', path: `/practice/${p.slug}/`, title: `${p.title} | ${site.name}, ${site.role}`, description: p.short },
    `${phero({ n: pad(i + 1), photo: p.img, pos: p.pos, crumbs: [{ label: 'Home', href: '/' }, { label: 'Practice', href: '/practice/' }, { label: `${pad(i + 1)} of ${pad(practice.length)}` }], title: `${esc(words.join(' '))} <em>${esc(last)}</em>`, lead: p.short })}

<section class="area">
  <div class="wrap area-grid">
    <div class="area-side">
      ${tag(1, 'Scope')}
      <p class="area-intro" data-rise>${esc(p.intro)}</p>
      <figure class="area-fig"><div class="ph" data-reveal>${img(p.img, { sizes: '(max-width: 1000px) 100vw, 40vw', pos: p.pos, attr: 'data-parallax' })}</div></figure>
      <div class="area-laws" data-rise><p>Law most often in play</p><ul>${p.laws.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>
    </div>
    <ol class="area-points">
      ${p.points.map(([t, d], k) => `<li data-rise><span>${pad(k + 1)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="method-sec method-tint">
  <div class="wrap">
    <header class="sec-head">
      ${tag(2, 'Method')}
      <h2 data-split>How a matter moves<br><em>through the office.</em></h2>
    </header>
    <ol class="method" data-method>
      ${method.map(([t, d], k) => `<li data-rise><span>${pad(k + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<a class="next" href="/practice/${next.slug}/">
  <span class="next-photo" aria-hidden="true">${img(next.img, { sizes: '100vw', pos: next.pos })}</span>
  <div class="wrap"><p class="next-k">Next field</p><p class="next-t">${esc(next.title)} ${arrow}</p></div>
</a>
${cta()}`
  );
};

const contact = () =>
  page(
    { id: 'contact', path: '/contact/', title: `Contact | ${site.name}, ${site.role}`, description: `Contact the office of ${site.name}, ${site.role}, ${site.city}. Phone ${site.phone}.` },
    `${phero({ n: '@', photo: 'civil', pos: '50% 60%', crumbs: [{ label: 'Home', href: '/' }, { label: 'Contact' }], title: `Write to <em>the office.</em>`, lead: `The office is open ${site.hours}.` })}

<section class="contact">
  <div class="wrap contact-grid">
    <div class="contact-info">
      ${tag(1, 'Office')}
      <ul class="contact-list">
        <li data-rise><span>Mobile</span><a href="tel:${tel(site.phone)}">${esc(site.phone)}</a></li>
        <li data-rise><span>Office</span><a href="tel:${tel(site.landline)}">${esc(site.landline)}</a><small>${esc(site.hours)}</small></li>
        <li data-rise><span>Email</span><a href="mailto:${site.email}">${esc(site.email)}</a></li>
        <li data-rise><span>Address</span><p>${esc(site.address)}</p></li>
        <li data-rise><span>${esc(site.clerk.role)}</span><p>${esc(site.clerk.name)}</p><a href="tel:${tel(site.clerk.phone)}">${esc(site.clerk.phone)}</a></li>
      </ul>
      <p class="contact-social" data-rise>${site.social.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(l)} ${arrow}</a>`).join('')}</p>
    </div>
    <form class="form" data-form novalidate>
      ${tag(2, 'A note to the office').replace('class="tag"', 'class="tag tag-light"')}
      <label><span>Name</span><input name="name" autocomplete="name" required></label>
      <label><span>Mobile number</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
      <label><span>Email (optional)</span><input name="email" type="email" autocomplete="email"></label>
      <label><span>Field of law</span><select name="area">${practice.map((p) => `<option>${esc(p.title)}</option>`).join('')}<option>Other</option></select></label>
      <label><span>Your note</span><textarea name="message" rows="5" required></textarea></label>
      <p class="form-note">Please do not send confidential documents through this form. Sending a note does not create a lawyer-client relationship.</p>
      <button class="btn btn-red" type="submit"><span class="btn-bg"></span><span class="btn-t">Send the note</span>${arrow}</button>
      <p class="form-status" role="status" aria-live="polite" data-form-status></p>
    </form>
  </div>
</section>

<section class="faq">
  <div class="wrap faq-grid">
    <header class="sec-head">
      ${tag(3, 'Questions')}
      <h2 data-split>Before you <em>write.</em></h2>
    </header>
    <div class="faq-list">
      ${faqs.map(([q, a]) => `<details data-rise><summary>${esc(q)}<i></i></summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>`
  );

const notFound = () =>
  page(
    { id: 'nf', path: '/404', title: `Page not found | ${site.name}`, description: 'This page is not on the record.' },
    `${phero({ n: '404', crumbs: [{ label: 'Home', href: '/' }, { label: 'Not found' }], title: `Not on <em>the record.</em>`, lead: 'The page you asked for does not exist or has moved.' })}
<section class="nf"><div class="wrap">${btn('Back to the home page', '/', 'btn-dark')}</div></section>`
  );

const out = [
  ['index.html', home()],
  ['profile/index.html', profilePage()],
  ['practice/index.html', practiceIndex()],
  ...practice.map((p, i) => [`practice/${p.slug}/index.html`, practicePage(p, i)]),
  ['contact/index.html', contact()],
  ['404.html', notFound()],
];
for (const [file, html] of out) {
  const full = join(ROOT, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html);
}
writeFileSync(join(ROOT, 'pages.json'), JSON.stringify(out.map(([f]) => f), null, 2) + '\n');
writeFileSync(
  join(ROOT, 'public', 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out
    .filter(([f]) => f !== '404.html')
    .map(([f]) => `  <url><loc>${site.url}/${f.replace(/index\.html$/, '')}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
writeFileSync(join(ROOT, 'public', 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`Wrote ${out.length} pages`);
if (process.env.SHOW_CAPS) console.log([...CHANGED].sort().join('\n'));
