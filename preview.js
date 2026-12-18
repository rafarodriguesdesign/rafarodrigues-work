const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const icons = {
  out: '<path d="M5 19 19 5M5 5h14v14"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  moon: '<path d="M20.9 13.6a9 9 0 0 1-10.6-10.5 9 9 0 1 0 10.6 10.5Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19m0-14-1.5 1.5m-11 11L5 19"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 12h18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  focus: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M1 7v10M23 7v10"/>',
  work: '<rect x="2.5" y="7" width="19" height="14" rx="3"/><path d="M8 7V5q0-2 2-2h4q2 0 2 2v2M3 12q9 5 18 0M12 13v3"/>',
  side: '<path d="M12 2 1.8 7.5 12 13l10.2-5.5ZM2 12l10 5.5L22 12M2 16.5 12 22l10-5.5"/>',
  person: '<circle cx="12" cy="7" r="4.3"/><path d="M3.5 21a8.5 7 0 0 1 17 0Z"/>',
  arrow: '<path d="M3 12h17M13 5l7 7-7 7"/>',
  speech: '<path d="M4 5h16v12H10l-6 4zM8 9h8m-8 4h5"/>',
  orbit: '<ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(38,12,12)"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-38,12,12)"/>',
  book: '<path d="M4 5Q4 2 7 2h12v19H7q-3 0-3-3Zm0 14q0-3 3-3h12M8 7h7"/>'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const saved = {
  get(key) { try { return localStorage.getItem('rr.' + key); } catch { return null; } },
  set(key, val) { try { localStorage.setItem('rr.' + key, val); } catch { /* File storage may be disabled. */ } }
};
const query = new URLSearchParams(location.search);
const published = projects.filter(p => !p.side);
const readPage = () => {
  const path = location.hash.slice(1);
  return ['about', 'contact', 'side', ...projects.map(p => p.slug)].includes(path) ? path : 'work';
};
let route = readPage();
let lang = Math.max(0, locales.indexOf(query.get('lang') || saved.get('locale')));
const switchViews = !$('.views').hidden;
let mode = switchViews && query.get('view') === 'focus' ? 'focus' : 'gallery';
let index = history.state?.slide ?? 0;
let homeScroll = 0;
const t = key => copy[key][lang];
const page = $('#page');
const home = $('#home');
const zoom = 'cubic-bezier(.2,.8,.18,1)';
const label = (selector, key) => {
  $(selector).title = t(key);
  $(selector).setAttribute('aria-label', t(key));
};
function theme(value) {
  const dark = value === 'dark';
  document.documentElement.dataset.theme = value;
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
  label('#theme', dark ? 'light' : 'dark');
}
function cover(p, mini = false) {
  const layers = p.slug === 'bizcapital' ? '' : $('#' + p.slug + '-motion')?.innerHTML || '';
  const artwork = p.cover.startsWith('#')
    ? `<svg viewBox="0 0 1200 900"><use href="${p.cover}"/></svg>`
    : `<img src="assets/${p.cover}" width="1200" height="900" alt="">`;
  const frame = mini ? 'class="miniature"' : `class="cover" data-art="${p.slug}"`;
  return `<span ${frame} aria-hidden="true"><span class="scene ${p.slug}">
    <span class="float"><span class="product">
      ${artwork}${layers}
    </span></span></span></span>`;
}
// Keep the effect inside the cover. The outer frame moves between pages.
function animateCover(frame, onArrival) {
  const target = frame.closest('.case') || frame;
  let timer;
  function playOnce() {
    if (reduced.matches) return;
    clearTimeout(timer);
    frame.classList.add('playing');
    timer = setTimeout(() => frame.classList.remove('playing'), 1450);
  }
  target.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') frame.classList.add('hovered');
  });
  target.addEventListener('pointerleave', () => frame.classList.remove('hovered'));
  target.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') playOnce();
  });
  target.addEventListener('pointercancel', () => frame.classList.remove('playing','hovered'));
  // Continue a tap during the transition, without delaying navigation.
  if (onArrival) playOnce();
}
function card(p,n) {
  return `<a class="case" href="#${p.slug}" data-to="${p.slug}" ${!p.side && mode === 'focus' && n !== index ? 'hidden' : ''}>
    ${cover(p)}
    <span class="caption"><span>
      <strong>${p.brand}</strong>
      <span class="byline">${p.role} · ${p.projectYears || p.years}</span>
      <span class="card-title">${p.title[lang]}</span>
      <span class="card-stat">${p.stat[lang]}</span>
    </span><i>${icon('out')}</i></span></a>`;
}
function cards() {
  $('.cases').innerHTML = published.map(card).join('');
  $('.thumbs').innerHTML = published.map((p, n) =>
    `<button data-slide="${n}" aria-label="${p.brand}" aria-pressed="${index === n}">${cover(p, true)}</button>`).join('');
}
function zoomImage(asset,alt,width,height,group) {
  return `<div class="screen-scroll ${group}" style="--ratio:${width}/${height}">
    <button type="button" class="screen-zoom" aria-label="${t('enlarge')} · ${alt}" aria-pressed="false">
      <img src="assets/${asset}" alt="${alt}" width="${width}" height="${height}">
    </button>
  </div>`;
}
function detail(p) {
  const following = published[(published.indexOf(p) + 1) % published.length];
  const row = (heading, body) => `<section class="study-row"><h2>${t(heading)}</h2><div>${body}</div></section>`;
  const textRow = (heading, key) => row(heading, `<p>${p[key][lang]}</p>`);
  const stone = p.slug === 'stone';
  const biz = p.slug === 'bizcapital';
  const visual = stone ? zoomImage(p.cover,p.heroAlt[lang],2600,1177,'abc-main') :
    biz ? zoomImage(p.cover,p.screens[lang],4444,3660,'biz-main') : cover(p);
  const result = p.results ? row(stone || p.side ? 'scope' : 'result',
    `<div class="outcomes">${p.results.map(([value, ...names]) =>
      `<div><b>${value}</b>${names[lang]}</div>`).join('')}</div>`) : textRow('result','outcome');
  const myRole = row('team',`<h3>${p.role}</h3><p>${p.roleText[lang]}</p>
    ${p.team ? `<details class="credits"><summary>${t('teamLabel')}</summary><p>${p.team}</p></details>`:''}`);
  const challenge = row('context',`<p>${p.context[lang]}</p>${stone ? `<blockquote>${p.problem[lang]}</blockquote>`:''}`);
  const demo = stone ? `<section class="showcase">
      <div><small>${t('demoLabel')}</small><h2>${t('demo')}</h2><p>${t('demoText')}</p><p>${t('labels')}</p></div>
      <video muted controls playsinline preload="metadata" width="450" height="720" aria-label="${t('filters')}" src="assets/abc-filters.mp4#t=0.1"></video>
    </section>` : '';
  const story = stone ?
    `${challenge}${myRole}${textRow('research','research')}
     <img loading="lazy" class="fieldwork" src="assets/abc-research.png" alt="${t('research')}" width="1440" height="782">
     ${textRow('account','decision')}
     <figure>${zoomImage('abc-mobile.png',t('mobile'),1410,1488,'abc-mobile')}</figure>
     ${demo}
     <figure>${zoomImage('abc-search.png',t('filters'),1600,1207,'abc-search')}<figcaption>${t('filters')}</figcaption></figure>
     ${result}
     ${row('pos',`<p>${t('receipt')}</p>`)}` :
    biz ? `${result}${challenge}${myRole}${textRow('approach','decision')}
       <section class="showcase biz-close"><div><small>BizConta</small><h2>${t('accountView')}</h2><p>${p.detail[lang]}</p></div>
         <div class="shot"><img src="assets/biz-screens.svg" loading="lazy" alt="${t('accountView')}"></div></section>
       ${textRow('product','solution')}` :
    `${challenge}${myRole}${textRow('approach','solution')}${result}`;
  const backTo = p.side ? 'side' : 'work';
  return `<div class="detail">
    <div class="case-copy">
      <div class="eyebrow">${stone ? 'Stone ABC' : p.brand} <span>·</span> ${p.projectYears || p.years}</div>
      <h1>${p.title[lang]}</h1>
    </div>
    <figure class="first-view">
      ${visual}
      ${stone || biz ? '' : `<figcaption>${t(p.slug === 'pagar-me' ? 'checkout' : 'concept')}</figcaption>`}
      ${p.side ? '' : `<div class="case-dots">${published.map(item => `<a href="#${item.slug}" data-to="${item.slug}" aria-label="${item.brand}" ${item === p ? 'aria-current="page"' : ''}></a>`).join('')}</div>`}
    </figure>${story}
  </div>
  <footer class="case-footer">
    <a class="back" href="#${backTo}" data-to="${backTo}" aria-label="${t(p.side ? 'side' : 'back')}">${icon('arrow')}</a>
    <a class="next" data-to="${following.slug}" href="#${following.slug}">
      <strong>${following.brand} ${icon('arrow')}</strong>${cover(following, true)}
    </a>
  </footer>`;
}
function personal() {
  const linkedIn = `<a class="cta" href="https://www.linkedin.com/in/rafael-rodrigues-uxc/" rel="noopener noreferrer" target="_blank">LinkedIn ${icon('out')}</a>`;
  if (route === 'side') {
    return `<div class="personal side-entry"><h1>${t('side')}</h1><div>${projects.filter(p=>p.side).map(card).join('')}</div></div>`;
  }
  const contact = route === 'contact';
  const cv = contact ? '' : `<a class="cv" href="output/pdf/rafael-rodrigues-${locales[lang]}.pdf" download>${t('download')}</a>`;
  return `<div class="personal"><h1>${t(contact ? 'talk' : 'who')}</h1>
    <div><p>${t(contact ? 'contact':'bio')}</p>
      ${contact ? '' : `<h2>${t('leadership')}</h2><p>${t('story')}</p><p>${t('picpay')}</p><p>${t('outside')}</p>`}
      <div class="profile-links">${linkedIn}${cv}</div>
      ${contact ? '' : `<a class="entry" href="${interview.url}" target="_blank" rel="noopener noreferrer">
        <span><small>${t('interview')} · ${interview.credit}</small>${interview.title[lang]}</span>${icon('out')}</a>`}
    </div>
  </div>`;
}
const employerList = $('#employers');
let activeEmployer = null;
let employerTimeout;
function hideEmployer() {
  if (!activeEmployer) return;
  clearTimeout(employerTimeout);
  activeEmployer.setAttribute('aria-expanded', 'false');
  activeEmployer.nextElementSibling.hidden = true;
  activeEmployer = null;
}
function placeEmployer() {
  if (!activeEmployer) return;
  const tip = activeEmployer.nextElementSibling;
  const rect = activeEmployer.getBoundingClientRect();
  const center = rect.left + rect.width / 2;
  const gap = tip.offsetWidth / 2 + 12;
  const limit = document.documentElement.clientWidth - gap;
  const shift = Math.min(limit, Math.max(gap, center)) - center;
  tip.style.setProperty('--shift', shift + 'px');
  tip.classList.toggle('below', rect.top < tip.offsetHeight + 20 && innerHeight - rect.bottom > rect.top);
}
function showEmployer(button) {
  if (button === activeEmployer) return;
  hideEmployer();
  activeEmployer = button;
  button.setAttribute('aria-expanded', 'true');
  button.nextElementSibling.hidden = false;
  placeEmployer();
}
function renderEmployers() {
  employerList.innerHTML = employers.map((company, i) => `
    <li style="--mark-width:${company.width}px">
      <button type="button" aria-expanded="false" aria-controls="company-${i}" aria-describedby="company-${i}">
        <img src="assets/${company.logo}" width="${company.width}" alt="${company.name}">
      </button>
      <span id="company-${i}" class="company-tip" role="tooltip" hidden>
        <span>${company.sector[lang]}</span>
        <span class="company-role"><span class="sr">${t('team')} · </span>${company.role[lang]}</span>
      </span>
    </li>`).join('');
  for (const item of employerList.children) {
    const button = item.querySelector('button');
    // Scrolling a logo underneath a stationary pointer must not open a tip.
    button.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse' && !e.buttons) showEmployer(button);
    });
    item.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && activeEmployer === button) hideEmployer();
    });
    button.addEventListener('focus', () => {
      // Let the browser scroll a keyboard-focused logo into view first.
      requestAnimationFrame(() => {
        if (button.matches(':focus-visible')) showEmployer(button);
      });
    });
    button.addEventListener('blur', () => {
      if (activeEmployer === button) hideEmployer();
    });
    button.addEventListener('click', e => {
      if (activeEmployer === button && e.pointerType !== 'mouse') return hideEmployer();
      showEmployer(button);
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        employerTimeout = setTimeout(hideEmployer, 5000);
      }
    });
  }
}
document.addEventListener('pointerdown', e => {
  if (!employerList.contains(e.target)) hideEmployer();
});
window.addEventListener('resize', hideEmployer);
window.addEventListener('scroll', hideEmployer, {passive:true});
window.addEventListener('blur', hideEmployer);
document.addEventListener('visibilitychange', hideEmployer);

function render(enteredProject = false) {
  hideEmployer();
  const project = projects.find(p => p.slug === route);
  const isHome = route === 'work';
  if (project && !project.side) index = published.indexOf(project);
  document.documentElement.lang = lang === 1 ? 'pt-BR' : locales[lang];
  document.title = 'Rafa Rodrigues — ' + (project?.brand || t(isHome ? 'selected' : route === 'contact' ? 'talk' : route));
  document.body.dataset.view = mode;
  $$('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  $$('nav a').forEach(el => {
    if (el.dataset.to === (project?.side ? 'side' : project ? 'work' : route)) el.setAttribute('aria-current', project ? 'location' : 'page');
    else el.removeAttribute('aria-current');
  });
  $$('button[data-view]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.view === mode)));
  $('#locale span').textContent = locales[lang].toUpperCase();
  $$('#languages button').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === locales[lang])));
  label('#locale','language');
  label('#prev','previous');
  label('#next','next');
  home.hidden = !isHome;
  page.hidden = isHome;
  if (isHome) {
    page.replaceChildren();
    renderEmployers();
    cards();
  } else {
    const back = project?.side ? "side" : "work";
    page.innerHTML = `<a class="back" href="#${back}" data-to="${back}">${icon('arrow')} ${t(project?.side ? "side" : "back")}</a>
        ${project ? detail(project) : personal()}`;
  }
  (isHome ? home : page).querySelectorAll('.cover').forEach(el => animateCover(el, enteredProject));
}

function remember() {
  const url = new URL(location.href);
  if (url.protocol !== 'file:') {
    url.searchParams.set('view', mode);
    url.searchParams.set('lang', locales[lang]);
  }
  history.replaceState({slide:index, mode, y:scrollY}, '', url);
}
let intro = [];
const motion = new Set();
function finishIntro() {
  intro.forEach(a => a.cancel());
  intro = [];
}
function reveal(el, from, duration, delay = 0) {
  const animation = el.animate([from, {opacity:1,transform:'none'}], {duration,delay,easing:zoom,fill:'backwards'});
  motion.add(animation);
  const clean = () => motion.delete(animation);
  animation.finished.then(clean, clean);
}
// Move the same artwork between layouts without blocking the live navigation.
function morph(change, target = 'main') {
  finishIntro();
  if (reduced.matches || !Element.prototype.animate) return change();
  const positions = new Map();
  const before = mode;
  const oldBar = $('.bar').getBoundingClientRect().top;
  for (const el of $$('[data-art]')) {
    const box = el.getBoundingClientRect();
    if (box.width) positions.set(el.dataset.art, box);
  }
  motion.forEach(a => a.cancel());
  change();
  if (typeof target === 'number') {
    reveal(page,{opacity:0,transform:`translateX(${target * 64}px)`},350);
    return;
  }
  const visible = $$('[data-art]').map(el => [el, el.getBoundingClientRect()]).filter(([,r]) => r.width);
  visible.forEach(([el, to], i) => {
    const from = positions.get(el.dataset.art);
    if (from && from.bottom > 0 && from.top < innerHeight) {
      const dx = from.left + from.width/2 - to.left - to.width/2;
      const dy = from.top + from.height/2 - to.top - to.height/2;
      reveal(el, {transform:`translate(${dx}px,${dy}px) scale(${from.width/to.width})`}, 610);
    } else {
      reveal(el, {opacity:0, transform:'translateY(20px) scale(.966)'}, 490, i*44);
    }
  });
  const slide = target === '.cases' && before === mode;
  if (before !== mode && route === 'work') {
    const delta = oldBar - $('.bar').getBoundingClientRect().top;
    reveal($('.bar'), {transform:'translateY(' + delta + 'px)'}, 520);
  }
  const parts = route !== 'work'
    ? '.back,.case-copy,figcaption,.next,.personal h1,.personal>div'
    : slide ? '.caption' : '.availability,.line>span,.proof,.role,.contact-block,.caption,.controls';
  $$(parts).filter(el => el.offsetWidth).forEach((el,i) => {
    const delay = before !== mode ? 155 : 0;
    reveal(el,{opacity:0,transform:'translateY(14px)'},390,delay + Math.min(145,i*38));
  });
}
function go(next, restore = null) {
  if (next === route && !restore) {
    window.scrollTo({top:0,behavior:reduced.matches ? 'instant' : 'smooth'});
    return;
  }
  if (route === 'work') homeScroll = scrollY;
  if (!restore) {
    remember();
    history.pushState({slide:index,mode,y:0}, '', '#' + next);
  }
  const from = route;
  const origin = published.findIndex(p => p.slug === from);
  const destination = published.findIndex(p => p.slug === next);
  const sliding = origin >= 0 && destination >= 0 && matchMedia('(max-width:900px)').matches;
  morph(() => {
    route = next;
    if (switchViews && restore?.mode) mode = restore.mode;
    if (restore?.slide != null) index = restore.slide;
    render(next !== 'work' && !restore);
    const y = restore?.y ?? (next === 'work' ? homeScroll : 0);
    window.scrollTo({top:y,behavior:'instant'});
    const focus = next === 'work' ? $('.case[data-to="' + from + '"]:not([hidden])') : null;
    (focus || $('main')).focus({preventScroll:true});
    remember();
  }, sliding ? ((origin+1)%published.length === destination ? 1 : -1) : 'main');
}
history.scrollRestoration = 'manual';
window.addEventListener('popstate', event => go(readPage(), event.state || {}));

function changeSlide(n) {
  const selected = (n + published.length) % published.length;
  if (selected === index) return;
  morph(() => {
    index = selected;
    $$('.case').forEach((el,i) => el.hidden = i !== index);
    $$('[data-slide]').forEach((el,i) => el.setAttribute('aria-pressed', String(i === index)));
    remember();
  }, '.cases');
}

function menu(open) {
  $('#languages').hidden = !open;
  $('#locale').setAttribute('aria-expanded', String(open));
}
document.addEventListener('click', event => {
  if (!event.target.closest('.language')) menu(false);
  const btn = event.target.closest('button,a');
  if (!btn) return;
  const data = btn.dataset;
  if (btn.classList.contains('screen-zoom')) {
    const box = btn.parentElement;
    const zooming = btn.getAttribute('aria-pressed') !== 'true';
    const rect = btn.getBoundingClientRect();
    const x = event.detail ? (event.clientX - rect.left) / rect.width : .5;
    const y = event.detail ? (event.clientY - rect.top) / rect.height : .5;
    btn.setAttribute('aria-pressed',String(zooming));
    box.scrollLeft = x * btn.offsetWidth - box.clientWidth / 2;
    box.scrollTop = y * btn.offsetHeight - box.clientHeight / 2;
  } else if (data.to) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
    event.preventDefault();
    go(data.to);
  } else if (btn.id === 'locale') {
    menu($('#languages').hidden);
  } else if (data.lang) {
    menu(false);
    $('#locale').focus({preventScroll:true});
    const anchor = route === 'work' ? $('.portfolio') : page;
    const before = anchor.getBoundingClientRect().top;
    lang = locales.indexOf(data.lang);
    saved.set('locale',data.lang);
    finishIntro();
    render();
    theme(document.documentElement.dataset.theme);
    if (before < 0) window.scrollBy({top:anchor.getBoundingClientRect().top-before,behavior:'instant'});
    remember();
  } else if (switchViews && data.view && mode !== data.view) {
    morph(() => {
      mode = data.view;
      render();
      remember();
    }, '.cases');
  } else if (btn.id === 'theme') {
    const value = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    theme(value);
    saved.set('theme', value);
  } else if (btn.id === 'prev') changeSlide(index - 1);
  else if (btn.id === 'next') changeSlide(index + 1);
  else if (data.slide !== undefined) changeSlide(Number(data.slide));
});
$('.language').addEventListener('focusout', e => {
  if (!e.currentTarget.contains(e.relatedTarget)) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && activeEmployer) { hideEmployer(); return; }
  if (e.key === 'Escape' && !$('#languages').hidden) { menu(false); $('#locale').focus(); return; }
  if (e.altKey || e.ctrlKey || e.metaKey || !$('#languages').hidden) return;
  if (route !== 'work') {
    if (e.key === 'Escape') go(route === 'stationzero' ? 'side' : 'work');
    return;
  }
  if (mode !== 'focus') return;
  if (e.key === 'ArrowLeft') changeSlide(index - 1);
  if (e.key === 'ArrowRight') changeSlide(index + 1);
});
let gesture;
page.addEventListener('touchstart', e => {
  gesture = !e.target.closest('.screen-zoom[aria-pressed=true],video') && e.touches.length === 1 && page.querySelector('.detail') && matchMedia('(max-width:900px)').matches
    ? e.touches[0] : null;
},{passive:true});
page.addEventListener('touchcancel', () => { gesture = null; });
page.addEventListener('touchend', e => {
  const start = gesture;
  gesture = null;
  if (!start || e.touches.length || window.getSelection()?.toString()) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) < 48 || Math.abs(dx) < 1.6 * Math.abs(dy)) return;
  const current = published.findIndex(p => p.slug === route);
  if (current >= 0) go(published[(current + (dx < 0 ? 1 : -1) + published.length) % published.length].slug);
},{passive:true});
let startX, startY;
$('.cases').addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
},{passive:true});
$('.cases').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;
  if (mode === 'focus' && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) changeSlide(index + (dx < 0 ? 1 : -1));
},{passive:true});

// The opening fan uses the actual project covers, including on small screens.
function enter() {
  if (reduced.matches || route !== 'work' || scrollY > 0 || !Element.prototype.animate) return;
  const run = (el, frames, duration, delay, easing = zoom) => {
    intro.push(el.animate(frames,{duration,delay,easing,fill:'backwards'}));
  };
  const fan = mode === 'gallery';
  const covers = $$('.case:not([hidden]) .cover');
  const rects = covers.map(el => el.getBoundingClientRect());
  covers.forEach((el, i) => {
    const r = rects[i];
    if (fan && i >= 2) {
      run(el,[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],480,850+i*35);
      return;
    }
    const offset = fan ? i - .5 : 0;
    const scale = Math.min(innerWidth < 650 ? .31 : .48,162/r.width);
    const x = innerWidth / 2 - r.left - r.width / 2;
    const y = Math.min(innerHeight*.48,460) - r.top - r.height/2;
    const pose = (d,dy,angle,s) => 'translate(' + (x + offset*d) + 'px,' + (y+dy) + 'px) rotate(' + offset*angle + 'deg) scale(' + s + ')';
    run(el, [
      {transform:pose(0,24,0,.08),opacity:0,easing:zoom},
      {transform:pose(24,0,10,scale),opacity:1,offset:.19,easing:zoom},
      {transform:pose(45,Math.abs(offset)*8,14,scale),opacity:1,offset:.33,easing:'cubic-bezier(.5,0,.12,1)'},
      {transform:'none',opacity:1}
    ],1190, i*45, 'linear');
  });
  const rise = [{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}];
  run($('header'),rise,520,425);
  run($('.availability'),rise,490,460);
  $$('.line > span').forEach((el,i) => run(el,[
    {opacity:0,transform:'translateY(155%)'},
    {opacity:1,offset:.32},
    {opacity:1,transform:'none'}
  ],620,495+i*75));
  run($('.proof'),rise,500,600);
  run($('.contact-block'),rise,530,640);
  run($('.role'),rise,500,700);
  run($('.bar'),rise,490,765);
  $$('.caption,.controls').forEach(el => run(el,rise,430,880));
  window.addEventListener('pointerdown',finishIntro,{once:true});
  window.addEventListener('keydown',finishIntro,{once:true});
  window.addEventListener('resize',finishIntro,{once:true});
  Promise.allSettled(intro.map(a=>a.finished)).then(finishIntro);
}
window.addEventListener('scroll', finishIntro, {once:true, passive:true});
theme(saved.get('theme') || 'light');
render();
remember();
enter();

