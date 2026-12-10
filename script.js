'use strict';

const root = document.documentElement;
const statusEl = document.querySelector('#status');
let statusTimer;
function flash(message) {
  statusEl.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { statusEl.textContent = ''; }, 2600);
}

/* ---------- temas ---------- */
const THEME_COLORS = { branco: '#f5f5f3', cinza: '#c9c9c5', azulado: '#0b1019', cinzento: '#141414' };
const themeButtons = [...document.querySelectorAll('[data-theme-pick]')];
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeMeta.setAttribute('content', THEME_COLORS[theme]);
  themeButtons.forEach(b => {
    const on = b.dataset.themePick === theme;
    b.setAttribute('aria-checked', String(on));
    b.tabIndex = on ? 0 : -1;
  });
}
applyTheme(THEME_COLORS[root.dataset.theme] ? root.dataset.theme : 'cinzento');

themeButtons.forEach((button, i) => {
  button.addEventListener('click', () => {
    applyTheme(button.dataset.themePick);
    try { localStorage.setItem('skidzz-theme', button.dataset.themePick); } catch (e) { /* só nesta visita */ }
  });
  // setas mudam o tema, como num grupo de opções
  button.addEventListener('keydown', event => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = themeButtons[(i + step + themeButtons.length) % themeButtons.length];
    next.click();
    next.focus();
  });
});

/* ---------- abas (uma "tela" por vez) ---------- */
const views = [...document.querySelectorAll('[data-view]')];
const tabLinks = [...document.querySelectorAll('[data-tab]')];

function showView(id, focus) {
  const view = views.find(v => v.dataset.view === id) || views[0];
  views.forEach(v => v.classList.toggle('active', v === view));
  tabLinks.forEach(a => {
    if (a.dataset.tab === view.dataset.view) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = view.dataset.view === 'inicio'
    ? 'SKIDZZ — Roblox dev & bots'
    : `${view.querySelector('h2').textContent} — SKIDZZ`;
  if (focus) {
    window.scrollTo(0, 0);
    const heading = view.querySelector('h1, h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

function route(focus) {
  let id = decodeURIComponent(location.hash.slice(1));
  if (id === 'avatar') id = 'roblox'; // a antiga aba do avatar agora fica em Roblox
  // um link interno (ex.: #conteudo) não troca de tela
  if (id && !views.some(v => v.dataset.view === id)) {
    if (!views.some(v => v.classList.contains('active'))) showView('inicio', false);
    return;
  }
  showView(id || 'inicio', focus);
}
window.addEventListener('hashchange', () => route(true));
route(false);
// cada aba é uma tela: ao abrir a página, começa do topo (não pula até a seção)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('load', () => window.scrollTo(0, 0));

/* ---------- filtros do Roblox ---------- */
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const groups = [...document.querySelectorAll('[data-group]')];
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const f = button.dataset.filter;
    filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    groups.forEach(g => { g.hidden = f !== 'all' && g.dataset.group !== f; });
  });
});

/* ---------- player do YouTube (só carrega no clique) ---------- */
document.querySelectorAll('.video[data-yt]').forEach(box => {
  const play = box.querySelector('.video-play');
  play.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0&modestbranding=1`;
    iframe.title = play.getAttribute('aria-label').replace('Reproduzir vídeo: ', '');
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    play.replaceWith(iframe);
    iframe.focus();
  });
});

/* ---------- abas de contato (discord / email) ---------- */
const contactTabs = [...document.querySelectorAll('.contact-tabs [role="tab"]')];
function selectContactTab(tab) {
  contactTabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
contactTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectContactTab(tab));
  tab.addEventListener('keydown', event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = contactTabs[(i + step + contactTabs.length) % contactTabs.length];
    selectContactTab(next);
    next.focus();
  });
});

/* ---------- email: montado aqui para não ficar exposto a robôs que leem o HTML ---------- */
const mailEl = document.querySelector('.mail-addr');
const EMAIL = `${mailEl.dataset.u}@${mailEl.dataset.d}`;
mailEl.textContent = EMAIL;

async function copy(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    flash(`✓ Copiado: ${label}`);
  } catch (e) {
    flash(`Copie à mão: ${text}`);
  }
}
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copy(b.dataset.copy, b.dataset.copy)));
document.querySelector('[data-copy-mail]').addEventListener('click', () => copy(EMAIL, 'email'));

const form = document.querySelector('#mail-form');
const errorEl = document.querySelector('#mail-error');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.name;
  const body = form.elements.body;
  const missing = [name, body].filter(f => !f.value.trim());
  [name, body].forEach(f => f.setAttribute('aria-invalid', String(missing.includes(f))));
  if (missing.length) {
    errorEl.textContent = 'Preencha o seu nome e a mensagem.';
    errorEl.hidden = false;
    missing[0].focus();
    return;
  }
  errorEl.hidden = true;
  const subject = `[Portfólio] ${form.elements.subject.value} — ${name.value.trim()}`;
  const text = `${body.value.trim()}\n\n— ${name.value.trim()}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  flash('Abrindo o seu app de email…');
});

document.querySelector('#year').textContent = new Date().getFullYear();
