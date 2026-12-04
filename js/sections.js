import { I18N } from './i18n.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- E-mail: troque aqui e ele muda no topo, no Contato e no atalho lateral ---------- */
const CONTACT_EMAIL = 'jackrj090603@gmail.com';
document.querySelectorAll('[data-email]').forEach((a) => {
  a.textContent = CONTACT_EMAIL;
  a.href = `mailto:${CONTACT_EMAIL}`;
});
document.querySelectorAll('[data-email-link]').forEach((a) => { a.href = `mailto:${CONTACT_EMAIL}`; });

/* ---------- Ícones das ferramentas e idiomas do Jack ---------- */
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
const svg = (body) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${body}</svg>`)}`;

const TECH_LABELS = {
  pt: {
    python: 'Python (Dados)',
    excel: 'Excel Avançado',
    ai: 'IA Aplicada',
    kpis: 'Processos & KPIs',
    lang_es: 'Espanhol · Nativo',
    lang_pt: 'Português · Avançado',
    lang_en: 'Inglês · Interm.',
    lang_zh: 'Mandarim · Básico',
  },
  en: {
    python: 'Python (Data)',
    excel: 'Advanced Excel',
    ai: 'Applied AI',
    kpis: 'Processes & KPIs',
    lang_es: 'Spanish · Native',
    lang_pt: 'Portuguese · Advanced',
    lang_en: 'English · Interm.',
    lang_zh: 'Mandarin · Basic',
  },
  es: {
    python: 'Python (Datos)',
    excel: 'Excel Avanzado',
    ai: 'IA Aplicada',
    kpis: 'Procesos y KPIs',
    lang_es: 'Español · Nativo',
    lang_pt: 'Portugués · Avanzado',
    lang_en: 'Inglés · Interm.',
    lang_zh: 'Mandarín · Básico',
  },
};

const TECH = {
  python: ['Python', svg('<path d="M15.8 4c-5.4 0-5 2.3-5 2.3v2.4h5.1v.8H8.7S5 9.1 5 14.7s3.2 5.4 3.2 5.4h1.9v-2.6s-.1-3.2 3.1-3.2h5.4s3 .1 3-2.9V6.9S22.1 4 15.8 4zm-2.9 1.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" fill="#3776ab"/><path d="M16.2 28c5.4 0 5-2.3 5-2.3v-2.4h-5.1v-.8h7.2s3.7.4 3.7-5.2-3.2-5.4-3.2-5.4h-1.9v2.6s.1 3.2-3.1 3.2h-5.4s-3-.1-3 2.9v4.5S9.9 28 16.2 28zm2.9-1.7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" fill="#ffd43b"/>')],
  excel: ['Excel Avançado', svg('<rect x="4" y="5" width="24" height="22" rx="3" fill="#1d7a45"/><path d="M11 11l10 10M21 11L11 21" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')],
  powerbi: ['Power BI', svg('<g fill="#f2c811"><rect x="5" y="15" width="5" height="12" rx="1.5"/><rect x="13" y="9" width="5" height="18" rx="1.5"/><rect x="21" y="4" width="5" height="23" rx="1.5"/></g>')],
  rstudio: ['RStudio', svg('<circle cx="16" cy="16" r="13" fill="#4f94d4"/><text x="16" y="22" font-family="Arial" font-weight="800" font-size="16" fill="#fff" text-anchor="middle">R</text>')],
  powerautomate: ['Power Automate', svg('<path d="M4 8h12l6 8-6 8H4l6-8z" fill="#0066ff"/><path d="M14 8h10l4 8-4 8H14l6-8z" fill="#5aa8ff"/>')],
  n8n: ['n8n', svg('<g fill="none" stroke="#ff6d5a" stroke-width="2.4" stroke-linecap="round"><circle cx="7" cy="16" r="3.2" fill="#ff6d5a"/><circle cx="16" cy="10" r="3.2" fill="#ff6d5a"/><circle cx="25" cy="10" r="3.2" fill="#ff6d5a"/><circle cx="25" cy="22" r="3.2" fill="#ff6d5a"/><path d="M10.2 14.2L13 11.8M19.2 10H21.8M18.2 12.6L22.6 19.6"/></g>')],
  ai: ['IA Aplicada', svg('<path d="M15 3l2.5 7.2L25 13l-7.5 2.5L15 23l-2.5-7.5L5 13l7.5-2.8z" fill="#5aa8ff"/><path d="M24.5 19.5l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2z" fill="#5ee3a1"/>')],
  kpis: ['Processos & KPIs', svg('<g fill="none" stroke="#5ee3a1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 24h24"/><path d="M7 19l6-6 4 4 8-9"/><path d="M21 8h4v4"/></g>')],
  salesfoco: ['SalesFOCO', svg('<circle cx="16" cy="16" r="12" fill="none" stroke="#1e88ff" stroke-width="2.6"/><circle cx="16" cy="16" r="6.5" fill="none" stroke="#5aa8ff" stroke-width="2.4"/><circle cx="16" cy="16" r="2.6" fill="#ffd479"/>')],
  indecx: ['Índecx', svg('<rect x="4" y="6" width="24" height="20" rx="4" fill="#6c5ce7"/><path d="M9 17.5l3.5 3.5 10.5-10.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')],
  adobecommerce: ['Adobe Commerce', svg('<path d="M16 4l11 6.3v11.4L16 28 5 21.7V10.3z" fill="#f46f25"/><path d="M16 9l5.5 3.2v6.6L16 22l-5.5-3.2v-6.6z" fill="#fff"/>')],
  sharepoint: ['SharePoint', svg('<circle cx="13" cy="12" r="7.5" fill="#036c70"/><circle cx="21.5" cy="17" r="6" fill="#1a9ba1"/><circle cx="14.5" cy="22.5" r="5" fill="#37c6d0"/><rect x="4" y="10" width="12" height="12" rx="2.5" fill="#038387"/><text x="10" y="19" font-family="Arial" font-weight="700" font-size="9" fill="#fff" text-anchor="middle">S</text>')],
  lang_es: ['Espanhol · Nativo', svg('<circle cx="16" cy="16" r="13" fill="#c60b1e"/><rect x="3" y="11" width="26" height="10" fill="#ffc400"/><text x="16" y="19.5" font-family="Arial" font-weight="800" font-size="10.5" fill="#7a0712" text-anchor="middle">ES</text>')],
  lang_pt: ['Português · Avançado', svg('<circle cx="16" cy="16" r="13" fill="#009c3b"/><polygon points="16,6 27,16 16,26 5,16" fill="#ffdf00"/><circle cx="16" cy="16" r="5.6" fill="#002776"/><text x="16" y="18.6" font-family="Arial" font-weight="800" font-size="7.5" fill="#fff" text-anchor="middle">PT</text>')],
  lang_en: ['Inglês · Interm.', svg('<circle cx="16" cy="16" r="13" fill="#1d4ed8"/><text x="16" y="20.5" font-family="Arial" font-weight="800" font-size="12" fill="#fff" text-anchor="middle">EN</text>')],
  lang_zh: ['Mandarim · Básico', svg('<circle cx="16" cy="16" r="13" fill="#de2910"/><text x="16" y="21" font-family="Arial" font-weight="800" font-size="13" fill="#ffde00" text-anchor="middle">中</text>')],
  spotify: ['Spotify', svg('<circle cx="16" cy="16" r="13" fill="#1db954"/><path d="M9.5 13c4.2-1.2 8.7-.8 12.2 1.1M10.5 16.8c3.4-.9 7-.6 9.9.9M11.6 20.4c2.6-.7 5.4-.4 7.7.7" fill="none" stroke="#08142b" stroke-width="2.1" stroke-linecap="round"/>')],
  youtube: ['YouTube', svg('<rect x="3" y="7" width="26" height="18" rx="4.5" fill="#ff0033"/><polygon points="13.5,12 21,16 13.5,20" fill="#fff"/>')],
  instagram: ['Instagram', svg('<defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#f58529"/><stop offset="0.5" stop-color="#dd2a7b"/><stop offset="1" stop-color="#8134af"/></linearGradient></defs><rect x="4" y="4" width="24" height="24" rx="6.5" fill="url(#ig)"/><circle cx="16" cy="16" r="5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="22.4" cy="9.6" r="1.4" fill="#fff"/>')],
};

function currentLang() {
  const l = (document.documentElement.lang || 'pt').slice(0, 2);
  return TECH_LABELS[l] ? l : 'pt';
}

function renderTech(list, withBubble) {
  const lang = currentLang();
  list.innerHTML = '';
  list.dataset.tech.split(/\s+/).forEach((key, i) => {
    const [defaultLabel, src] = TECH[key] ?? [key, ''];
    const label = TECH_LABELS[lang]?.[key] ?? defaultLabel;
    const li = document.createElement('li');
    li.style.setProperty('--i', i);
    const img = `<img class="ticon" src="${src}" alt="" loading="lazy" />`;
    li.innerHTML = `${withBubble ? `<span class="tech-bubble">${img}</span>` : img}<span>${label}</span>`;
    list.append(li);
  });
}

function renderAllTech() {
  document.querySelectorAll('.tech-grid').forEach((ul) => renderTech(ul, true));
  document.querySelectorAll('.ptech').forEach((ul) => renderTech(ul, false));
}
renderAllTech();

/* ---------- Revelar ao entrar na tela ---------- */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      if (e.target.classList.contains('svc-list')) [...e.target.children].forEach((c) => c.classList.add('in'));
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.2 });
document.querySelectorAll('.reveal, .svc-list, .tech-grid').forEach((el) => io.observe(el));

/* ---------- O que eu faço: acordeão (um aberto por vez) ---------- */
const cards = [...document.querySelectorAll('.svc')];
function openCard(card, open = true) {
  cards.forEach((c) => {
    c.classList.toggle('open', c === card && open);
    c.querySelector('.svc-head').setAttribute('aria-expanded', String(c === card && open));
  });
}
cards.forEach((card) => {
  card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') openCard(card); });
  card.querySelector('.svc-head').addEventListener('click', () => openCard(card, !card.classList.contains('open')));
});

/* ---------- Sobre: palavras acendem conforme a rolagem ---------- */
const about = document.querySelector('.about');
const aboutText = document.querySelector('[data-words]');
if (!aboutText.textContent.trim()) {
  let lang = 'pt';
  try { lang = localStorage.getItem('lang') || 'pt'; } catch {}
  aboutText.innerHTML = (I18N[lang] || I18N.pt)['about.text'];
}

let words = [];
function splitWords() {
  const parts = [];
  for (const node of [...aboutText.childNodes]) {
    if (node.nodeType === Node.TEXT_NODE) {
      for (const w of node.textContent.split(/\s+/)) {
        if (!w) continue;
        const span = document.createElement('span');
        span.className = 'word';
        span.textContent = w;
        parts.push(span, ' ');
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      node.classList.add('word');
      parts.push(node, ' ');
    }
  }
  aboutText.replaceChildren(...parts);
  aboutText.innerHTML = aboutText.innerHTML.replace(/ (<span class="word">[.,;:])/g, '$1');
  words = [...aboutText.querySelectorAll('.word')];
}
splitWords();
window.addEventListener('langchange', () => {
  splitWords();
  renderAllTech();
  onScroll();
});

/* ---------- Carreira: linha cresce e o cargo do meio da tela acende ---------- */
const timeline = document.querySelector('.timeline');
const jobs = [...document.querySelectorAll('.timeline:not(.edu) .job')];

/* ---------- Projetos: rolagem vertical vira movimento horizontal ---------- */
const projects = document.querySelector('.projects');
const track = document.querySelector('.projects-track');
const pcards = [...track.children];
const counter = document.querySelector('[data-counter]');
document.querySelector('[data-total]').textContent = String(pcards.length).padStart(2, '0');
let travel = 0;
function measureProjects() {
  travel = Math.max(0, track.scrollWidth - window.innerWidth);
  track.classList.toggle('fits', travel === 0);
  projects.classList.toggle('fits', travel === 0);
  projects.style.setProperty('--projects-h', `${window.innerHeight + travel}px`);
}

/* ---------- Menu: link da seção atual ---------- */
const navLinks = [...document.querySelectorAll('.nav a')];
const navTargets = navLinks.map((a) => document.querySelector(a.getAttribute('href')));

function onScroll() {
  const vh = window.innerHeight;
  document.body.classList.toggle('scrolled', window.scrollY > 40);

  // Sobre
  const ar = about.getBoundingClientRect();
  const ap = clamp(-ar.top / (ar.height - vh), 0, 1);
  about.style.setProperty('--about-in', clamp((vh - ar.top) / vh * 1.4 - 0.4, 0, 1).toFixed(3));
  const lit = Math.round(clamp(ap * 1.35, 0, 1) * words.length);
  words.forEach((w, i) => w.classList.toggle('lit', i < lit));

  // Carreira
  const tr = timeline.getBoundingClientRect();
  timeline.style.setProperty('--grow', clamp((vh * 0.55 - tr.top) / tr.height, 0, 1).toFixed(3));
  let best = null, bestDist = Infinity;
  for (const job of jobs) {
    const r = job.getBoundingClientRect();
    const d = Math.abs(r.top + r.height / 2 - vh * 0.5);
    if (d < bestDist) { bestDist = d; best = job; }
  }
  jobs.forEach((j) => j.classList.toggle('active', j === best && bestDist < vh * 0.45));

  // Projetos
  const pr = projects.getBoundingClientRect();
  const pp = clamp(-pr.top / Math.max(1, pr.height - vh), 0, 1);
  track.style.setProperty('--x', (pp * travel).toFixed(1));
  projects.style.setProperty('--p', pp.toFixed(3));
  counter.textContent = String(Math.min(pcards.length, Math.floor(pp * (pcards.length - 1) + 0.5) + 1)).padStart(2, '0');
  document.body.classList.toggle('in-projects', pr.top < vh * 0.65 && pr.bottom > vh * 0.25);

  // Menu
  let current = -1;
  navTargets.forEach((sec, i) => { if (sec && sec.getBoundingClientRect().top < vh * 0.5) current = i; });
  navLinks.forEach((a, i) => a.classList.toggle('active', i === current));
}

/* ---------- Navegação: rolagem suave até cada seção ---------- */
function navTarget(hash) {
  const vh = window.innerHeight;
  const maxY = document.documentElement.scrollHeight - vh;
  if (hash === '#inicio') return 0;
  if (hash === '#sobre') return about.offsetTop + (about.offsetHeight - vh) * 0.75;
  if (hash === '#contato') return maxY;
  const el = document.querySelector(hash);
  return el ? Math.min(maxY, el.getBoundingClientRect().top + window.scrollY) : null;
}

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
let scrollAnim = 0;
function smoothScrollTo(y) {
  cancelAnimationFrame(scrollAnim);
  const startY = window.scrollY, dist = y - startY;
  if (Math.abs(dist) < 2) return;
  const dur = clamp(500 + Math.abs(dist) * 0.12, 700, 1600);
  const t0 = performance.now();
  const step = (now) => {
    const t = clamp((now - t0) / dur, 0, 1);
    window.scrollTo(0, startY + dist * easeInOutCubic(t));
    if (t < 1) scrollAnim = requestAnimationFrame(step);
  };
  scrollAnim = requestAnimationFrame(step);
}
for (const ev of ['wheel', 'touchstart', 'keydown']) {
  window.addEventListener(ev, () => cancelAnimationFrame(scrollAnim), { passive: true });
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const hash = a.getAttribute('href');
  const y = navTarget(hash);
  if (y == null) return;
  e.preventDefault();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) window.scrollTo(0, y);
  else smoothScrollTo(y);
  history.replaceState(null, '', hash);
});

measureProjects();
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => { measureProjects(); onScroll(); });
onScroll();

/* ---------- Modal de detalhes (Cases dos Projetos, PT · EN · ES) ---------- */
const CASES = {
  cvm: {
    pt: {
      kicker: 'CF TECH · Ceará Finance · App em Produção',
      title: 'Fatos Relevantes CVM — Monitor de Mercado',
      context: 'Analistas e estudantes de mercado financeiro precisam acompanhar comunicados e Fatos Relevantes oficiais da CVM sem perder tempo garimpando portais dispersos.',
      actions: [
        'Desenvolvimento de uma aplicação web publicada em produção na CF TECH (Ceará Finance) para consulta centralizada de Fatos Relevantes da CVM.',
        'Estruturação dos dados e interface focada em leitura rápida para apoio a análises de empresas listadas na B3.',
        'Atuação integrada à liga de mercado financeiro da UFC, incluindo a co-organização do CF Summit 2026.',
      ],
      tags: ['Fatos Relevantes CVM', 'Web App', 'Python', 'Mercado de Capitais', 'B3', 'CF Summit 2026'],
    },
    en: {
      kicker: 'CF TECH · Ceará Finance · Live Web App',
      title: 'CVM Material Facts — Market Monitor',
      context: 'Equity analysts and finance students need fast access to official CVM Material Facts without manually digging through fragmented regulatory filings.',
      actions: [
        'Built and shipped a live web application at CF TECH (Ceará Finance) for centralized querying of CVM Material Facts.',
        'Structured regulatory data into a clean interface built for quick corporate event tracking across B3-listed companies.',
        'Combined technical delivery with leadership at UFC’s finance league, including co-organizing CF Summit 2026.',
      ],
      tags: ['CVM Filings', 'Web App', 'Python', 'Capital Markets', 'B3', 'CF Summit 2026'],
    },
    es: {
      kicker: 'CF TECH · Ceará Finance · App en Producción',
      title: 'Hechos Relevantes CVM — Monitor de Mercado',
      context: 'Analistas y estudiantes de finanzas necesitan monitorear comunicados oficiales de la CVM sin perder tiempo buscando en portales dispersos.',
      actions: [
        'Desarrollo de una aplicación web publicada en producción en CF TECH (Ceará Finance) para consulta centralizada de Fatos Relevantes de la CVM.',
        'Estructuración de datos e interfaz pensada para lectura ágil de eventos corporativos en la B3.',
        'Trabajo integrado en la liga de mercado financiero de la UFC, incluyendo la co-organización del CF Summit 2026.',
      ],
      tags: ['Datos CVM', 'Web App', 'Python', 'Mercado de Capitales', 'B3', 'CF Summit 2026'],
    },
  },
  eleicoes: {
    pt: {
      kicker: 'CF TECH · Estudo Quantitativo B3 (13 Slides)',
      title: 'O Efeito Eleitoral na Bolsa de Valores (1994–2026)',
      context: 'Testar empiricamente se o tradicional "rali eleitoral" na B3 é um padrão real de descompressão de risco ou mera coincidência estatística — separando ideologia de choque de expectativas.',
      actions: [
        'Estudo de evento (d0 a d20) nos 9 pleitos do Plano Real (1994–2026) comparados a um benchmark de controle de 24 outubros sem eleição.',
        'Rigor econométrico isolando a distorção da hiperinflação de 1989 e aplicando o teste estatístico de Welch (p = 0,55) sobre a hipótese ideológica.',
        'Análise da dinâmica técnica do 2º turno (Sell on the News, Volatility Crush, Delta Hedging e beta político de estatais como PETR4 e BBAS3).',
      ],
      tags: ['Estudo de Evento', 'Ibovespa', 'Econometria', 'Teste de Welch', 'Volatility Crush', 'B3 & TSE'],
    },
    en: {
      kicker: 'CF TECH · Quantitative B3 Study (13 Slides)',
      title: 'The Presidential Election Effect on B3 (1994–2026)',
      context: 'Empirically testing whether Brazil’s post-election equity rally reflects real risk decompression or statistical noise — separating ideology from expectation shocks.',
      actions: [
        'Event study (d0–d20) across all 9 Plano Real presidential elections (1994–2026) benchmarked against 24 non-election Octobers.',
        'Econometric rigor isolating 1989 hyperinflation distortion and applying Welch’s t-test (p = 0.55) to test ideological myths.',
        'Analyzed second-round derivatives mechanics (Sell on the News, Volatility Crush, Delta Hedging and state-owned beta in PETR4/BBAS3).',
      ],
      tags: ['Event Study', 'Ibovespa', 'Econometrics', 'Welch Test', 'Volatility Crush', 'B3 & TSE'],
    },
    es: {
      kicker: 'CF TECH · Estudio Cuantitativo B3 (13 Slides)',
      title: 'El Efecto Electoral en la Bolsa de Valores (1994–2026)',
      context: 'Evaluar empíricamente si el rally electoral en la B3 responde a descompresión real de riesgo o ruido estadístico, separando ideología de sorpresas frente al consenso.',
      actions: [
        'Estudio de evento (d0 a d20) en las 9 elecciones del Plan Real (1994–2026) frente a un benchmark de control de 24 octubres neutros.',
        'Rigor econométrico aislando la hiperinflación de 1989 y aplicando la prueba de Welch (p = 0,55) sobre el mito ideológico.',
        'Análisis de dinámica técnica de segunda vuelta (Sell on the News, Volatility Crush, Delta Hedging y beta político en PETR4/BBAS3).',
      ],
      tags: ['Estudio de Evento', 'Ibovespa', 'Econometría', 'Prueba de Welch', 'Volatility Crush', 'B3 y TSE'],
    },
  },
  itau: {
    pt: {
      kicker: 'Itaú Asset · 2026 · Mercado Financeiro',
      title: 'Desafio Quant AI Itaú Asset',
      context: 'Competição quantitativa promovida pela Itaú Asset voltada à aplicação de análise de dados e inteligência artificial em problemas reais de investimentos e mercado financeiro.',
      actions: [
        'Desenvolvimento em equipe de soluções quantitativas voltadas a decisões de investimento.',
        'Uso combinado de análise exploratória de dados, estatística e ferramentas de IA.',
        'Estruturação lógica das hipóteses financeiras e apresentação dos resultados do grupo.',
      ],
      tags: ['Análise Quantitativa', 'Mercado Financeiro', 'IA Aplicada', 'Python', 'RStudio', 'Excel Avançado'],
    },
    en: {
      kicker: 'Itaú Asset · 2026 · Financial Markets',
      title: 'Itaú Asset Quant AI Challenge',
      context: 'Quantitative competition hosted by Itaú Asset focused on applying data analytics and artificial intelligence to real-world investment challenges.',
      actions: [
        'Collaborated in a team to design quantitative solutions supporting investment decisions.',
        'Combined exploratory data analysis, statistics and applied AI workflows.',
        'Structured financial hypotheses and presented analytical findings clearly.',
      ],
      tags: ['Quantitative Analysis', 'Financial Markets', 'Applied AI', 'Python', 'RStudio', 'Advanced Excel'],
    },
    es: {
      kicker: 'Itaú Asset · 2026 · Mercado Financiero',
      title: 'Desafío Quant AI Itaú Asset',
      context: 'Competencia cuantitativa promovida por Itaú Asset enfocada en aplicar análisis de datos e inteligencia artificial a desafíos reales de inversión.',
      actions: [
        'Desarrollo en equipo de soluciones cuantitativas aplicadas a decisiones de inversión.',
        'Integración de análisis exploratorio de datos, estadística y herramientas de IA.',
        'Estructuración de hipótesis financieras y presentación de resultados.',
      ],
      tags: ['Análisis Cuantitativo', 'Mercado Financiero', 'IA Aplicada', 'Python', 'RStudio', 'Excel Avanzado'],
    },
  },
  sebrae: {
    pt: {
      kicker: 'SEBRAE CE · Gestão de Clientes & BI',
      title: 'Indicadores NPS/CSAT, Dashboards & Automação CRM',
      context: 'Atuação na área de Gestão de Clientes do SEBRAE Ceará apoiando o acompanhamento de experiência do cliente, consolidação de dados e transformação digital de rotinas operacionais.',
      actions: [
        'Construção e acompanhamento de indicadores de NPS e CSAT e relatórios gerenciais no Power BI.',
        'Tratamento e organização de bases de dados com Excel Avançado e SharePoint.',
        'Automação de fluxos operacionais com Power Automate e n8n integrados a SalesFOCO, Índecx e Adobe Commerce.',
        'Apoio à operacionalização de grandes eventos de inovação como o Siará Tech Summit.',
      ],
      tags: ['Power BI', 'NPS & CSAT', 'Power Automate', 'n8n', 'Excel Avançado', 'SharePoint', 'SalesFOCO', 'Índecx'],
    },
    en: {
      kicker: 'SEBRAE CE · Client Management & BI',
      title: 'NPS/CSAT KPIs, Dashboards & CRM Automation',
      context: 'Supporting SEBRAE Ceará’s Client Management team in tracking customer experience metrics, consolidating corporate datasets and automating operational routines.',
      actions: [
        'Built and monitored NPS & CSAT indicators and executive dashboards in Power BI.',
        'Cleaned and consolidated operational datasets using Advanced Excel and SharePoint.',
        'Automated workflows with Power Automate and n8n integrated with SalesFOCO, Índecx and Adobe Commerce.',
        'Supported major regional innovation events including Siará Tech Summit.',
      ],
      tags: ['Power BI', 'NPS & CSAT', 'Power Automate', 'n8n', 'Advanced Excel', 'SharePoint', 'SalesFOCO', 'Índecx'],
    },
    es: {
      kicker: 'SEBRAE CE · Gestión de Clientes y BI',
      title: 'Indicadores NPS/CSAT, Dashboards y Automatización CRM',
      context: 'Participación en el área de Gestión de Clientes de SEBRAE Ceará apoyando el seguimiento de experiencia del cliente, consolidación de datos y transformación digital.',
      actions: [
        'Construcción y seguimiento de indicadores NPS y CSAT y reportes gerenciales en Power BI.',
        'Tratamiento y consolidación de bases con Excel Avanzado y SharePoint.',
        'Automatización de procesos con Power Automate y n8n junto a SalesFOCO, Índecx y Adobe Commerce.',
        'Apoyo a la operación de eventos de innovación como el Siará Tech Summit.',
      ],
      tags: ['Power BI', 'NPS y CSAT', 'Power Automate', 'n8n', 'Excel Avanzado', 'SharePoint', 'SalesFOCO', 'Índecx'],
    },
  },
  cf: {
    pt: {
      kicker: 'UFC · Liga de Mercado Financeiro · 2026',
      title: 'Ceará Finance & CF Summit 2026',
      context: 'Participação na organização estudantil de mercado financeiro da UFC unindo soluções tecnológicas, análise de dados e realização do CF Summit 2026.',
      actions: [
        'Co-organização do CF Summit 2026 atuando em planejamento, comunicação e relacionamento.',
        'Apoio à estruturação de processos internos, automações e soluções analíticas em Python.',
        'Iniciativas voltadas à educação financeira e aproximação de estudantes ao mercado de capitais.',
      ],
      tags: ['CF Summit 2026', 'Liderança & Eventos', 'Mercado de Capitais', 'Python', 'Automação', 'Networking'],
    },
    en: {
      kicker: 'UFC · Finance League · 2026',
      title: 'Ceará Finance & CF Summit 2026',
      context: 'Member of UFC’s student financial markets organization bridging technology, data initiatives and the delivery of CF Summit 2026.',
      actions: [
        'Co-organized CF Summit 2026 across event planning, communication and stakeholder relations.',
        'Supported internal process structuring, workflow automation and Python analytical scripts.',
        'Contributed to financial literacy and capital markets initiatives for university students.',
      ],
      tags: ['CF Summit 2026', 'Leadership & Events', 'Capital Markets', 'Python', 'Automation', 'Networking'],
    },
    es: {
      kicker: 'UFC · Liga de Mercado Financiero · 2026',
      title: 'Ceará Finance y CF Summit 2026',
      context: 'Participación en la organización estudiantil de mercado financiero de la UFC integrando tecnología, análisis de datos y la realización del CF Summit 2026.',
      actions: [
        'Co-organización del CF Summit 2026 en planificación, comunicación y relacionamiento.',
        'Apoyo en estructuración de procesos internos, automatizaciones y soluciones en Python.',
        'Iniciativas de educación financiera y acercamiento al mercado de capitales.',
      ],
      tags: ['CF Summit 2026', 'Liderazgo y Eventos', 'Mercado de Capitales', 'Python', 'Automatización', 'Networking'],
    },
  },
  macro: {
    pt: {
      kicker: 'Dragão do Mar & Sociedade de Debates da UFC',
      title: 'Research Macroeconômico & Argumentação',
      context: 'Combinação entre escrita analítica sobre empresas e macroeconomia no Dragão do Mar e desenvolvimento de oratória, negociação e pensamento crítico na Sociedade de Debates da UFC.',
      actions: [
        'Redação de análises sobre empresas, mercado financeiro, política monetária e indicadores econômicos.',
        'Pesquisa contínua de cenários macroeconômicos, valuation e tendências de mercado.',
        'Participação em competições acadêmicas de debate fortalecendo comunicação executiva e negociação.',
      ],
      tags: ['Macroeconomia', 'Análise de Empresas', 'Research', 'Oratória', 'Negociação', 'RStudio'],
    },
    en: {
      kicker: 'Dragão do Mar & UFC Debate Society',
      title: 'Macroeconomic Research & Public Speaking',
      context: 'Combining analytical market writing at Dragão do Mar with structured argumentation, negotiation and executive communication at the UFC Debate Society.',
      actions: [
        'Authored analyses on companies, financial markets, monetary policy and economic indicators.',
        'Researched macroeconomic scenarios, valuation fundamentals and market trends.',
        'Competed in academic debate tournaments honing persuasion and clear communication.',
      ],
      tags: ['Macroeconomics', 'Equity Research', 'Writing', 'Public Speaking', 'Negotiation', 'RStudio'],
    },
    es: {
      kicker: 'Dragão do Mar y Sociedad de Debates UFC',
      title: 'Research Macroeconómico y Argumentación',
      context: 'Combinación de redacción analítica sobre empresas y macroeconomía en Dragão do Mar con oratoria, negociación y pensamiento crítico en la Sociedad de Debates de la UFC.',
      actions: [
        'Redacción de análisis sobre empresas, mercado financiero, política monetaria e indicadores.',
        'Investigación continua de escenarios macroeconómicos, valuation y tendencias de mercado.',
        'Participación en torneos de debate académico fortaleciendo comunicación y negociación.',
      ],
      tags: ['Macroeconomía', 'Análisis de Empresas', 'Research', 'Oratoria', 'Negociación', 'RStudio'],
    },
  },
};

const modal = document.getElementById('caseModal');
let activeCase = null;

function renderCaseModal(id) {
  const entry = CASES[id]?.[currentLang()] || CASES[id]?.pt;
  if (!entry || !modal) return;
  activeCase = id;
  document.getElementById('caseKicker').textContent = entry.kicker;
  document.getElementById('caseTitle').textContent = entry.title;
  document.getElementById('caseContext').textContent = entry.context;
  const ul = document.getElementById('caseActions');
  ul.innerHTML = entry.actions.map((a) => `<li>${a}</li>`).join('');
  const tags = document.getElementById('caseTags');
  tags.innerHTML = entry.tags.map((t) => `<li>${t}</li>`).join('');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCaseModal() {
  if (!modal) return;
  modal.hidden = true;
  activeCase = null;
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-case]');
  if (btn) { renderCaseModal(btn.dataset.case); return; }
  if (e.target.closest('[data-close-case]')) closeCaseModal();
});
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && activeCase) closeCaseModal(); });
window.addEventListener('langchange', () => { if (activeCase) renderCaseModal(activeCase); });
