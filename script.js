/* =========================================================
   APEX DIGITAL 4.0 — script.js
   ========================================================= */
"use strict";

/* ---------- 1. Configuração ---------- */
const WHATSAPP_NUMBER = "258843838675";

/* Os nomes dos serviços são os mesmos em todo o site (cartões, janela e formulário). */
const SERVICES = {
  social: {
    title: "Gestão de Redes Sociais",
    desc: "Acompanhamento contínuo para deixar o perfil da tua marca activo, organizado e atractivo. Orçamento negociado conforme a frequência e o volume de conteúdos.",
    items: [
      "Planeamento e calendário editorial alinhado ao teu negócio",
      "Criação de peças visuais e textos para redes sociais",
      "Gestão e consistência da presença digital da marca",
      "Orçamento negociado directamente pelo WhatsApp"
    ]
  },
  video: {
    title: "Edição de Vídeo & Publicidade",
    desc: "Vídeos curtos e materiais publicitários feitos para prender a atenção e divulgar ofertas, lançamentos e serviços. Orçamento negociado por peça ou pacote.",
    items: [
      "Edição de vídeos promocionais, reels e anúncios comerciais",
      "Cortes dinâmicos, legendas e ritmo pensado para redes sociais",
      "Materiais publicitários adaptados para campanhas digitais",
      "Orçamento conforme o tipo e a quantidade de vídeos"
    ]
  },
  web: {
    title: "Websites & Lojas Digitais",
    desc: "Estrutura digital própria para apresentar a tua marca ou vender online com mais praticidade. Orçamento negociado de acordo com as funcionalidades necessárias.",
    items: [
      "Websites personalizados e lojas digitais responsivas",
      "Catálogo de produtos e encomendas pelo WhatsApp",
      "Integração de contactos, pagamentos e opções de entrega",
      "Orçamento conforme o âmbito do projecto"
    ]
  }
};

/* ---------- 2. Portfólio ----------
   Para publicar um projecto, acrescenta um objecto a esta lista e coloca
   as imagens na pasta assets/portfolio/. A galeria aparece sozinha.

   Exemplo (apaga as barras // para activar):
   {
     title: "Nome do projecto",
     client: "Nome do cliente",
     service: "Websites & Lojas Digitais",
     year: "2026",
     description: "Uma ou duas frases sobre o trabalho feito.",
     images: [
       { src: "assets/portfolio/projecto-1/capa.jpg", alt: "Descrição da imagem" },
       { src: "assets/portfolio/projecto-1/02.jpg",  alt: "Descrição da imagem" }
     ]
   },
*/
const PROJECTS = [
  // Ainda sem projectos publicados — não inventamos trabalhos.
];

const CAROUSEL_INTERVAL = 5000; // 5 segundos

/* ---------- 3. Utilitários ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const waUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const pad2 = (n) => String(n).padStart(2, "0");

function openWhatsApp(message) {
  const win = window.open(waUrl(message), "_blank", "noopener,noreferrer");
  if (!win) window.location.href = waUrl(message);
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "text") node.textContent = value;
    else if (key === "className") node.className = value;
    else node.setAttribute(key, value);
  });
  children.forEach((child) => child && node.appendChild(child));
  return node;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function trapFocus(container, event) {
  if (event.key !== "Tab") return;
  const items = $$(FOCUSABLE, container).filter((n) => n.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}

/* ---------- 4. Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $$("[data-year]").forEach((n) => { n.textContent = new Date().getFullYear(); });
  initImageFallbacks();
  initHeader();
  initMobileMenu();
  initReveal();
  initActiveNav();
  initServiceDialog();
  initQuoteForm();
  initWhatsAppFloat();
  initPortfolio();
});

/* ---------- 5. Imagens: se uma foto falhar, fica o fundo gráfico ---------- */
function initImageFallbacks() {
  $$("img[data-fallback]").forEach((img) => {
    const fail = () => img.parentElement && img.parentElement.classList.add("img-failed");
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) fail();
    img.addEventListener("error", fail, { once: true });
  });
}

/* ---------- 6. Cabeçalho: barra de progresso + modo compacto ---------- */
function initHeader() {
  const header = $("#site-header");
  const bar = $("#scroll-progress");
  if (!header) return;
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    if (bar) bar.style.transform = `scaleX(${progress})`;
    header.classList.toggle("is-compact", window.scrollY > 40);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

/* ---------- 7. Menu móvel ---------- */
function initMobileMenu() {
  const toggle = $("#menu-toggle");
  const menu = $("#mobile-menu");
  if (!toggle || !menu) return;

  const setOpen = (open, { returnFocus = true } = {}) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.hidden = !open;
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("no-scroll", open);
    if (open) { const firstLink = $("a", menu); if (firstLink) firstLink.focus(); }
    else if (returnFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((link) => link.addEventListener("click", () => setOpen(false, { returnFocus: false })));

  document.addEventListener("keydown", (event) => {
    if (menu.hidden) return;
    if (event.key === "Escape") setOpen(false);
    else if (event.key === "Tab") {
      // O foco circula entre o botão de fechar e os links do menu
      const items = [toggle, ...$$(FOCUSABLE, menu)];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  window.matchMedia("(min-width: 1024px)").addEventListener("change", (mq) => {
    if (mq.matches && !menu.hidden) setOpen(false, { returnFocus: false });
  });
}

/* ---------- 8. Animações de entrada ---------- */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion.matches) {
    items.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  // Pequeno atraso em cascata para elementos lado a lado
  items.forEach((n) => {
    const siblings = n.parentElement ? $$(":scope > .reveal", n.parentElement) : [];
    const index = siblings.indexOf(n);
    if (index > 0) n.style.transitionDelay = `${Math.min(index, 5) * 70}ms`;
    io.observe(n);
  });
}

/* ---------- 9. Link activo na navegação ---------- */
function initActiveNav() {
  const links = $$('.main-nav a, .mobile-menu a[href^="#"]:not(.btn)');
  const sections = ["servicos", "portfolio", "academy", "sobre", "contacto"].map((id) => document.getElementById(id)).filter(Boolean);
  if (!("IntersectionObserver" in window) || !sections.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      links.forEach((a) => {
        const active = a.getAttribute("href") === `#${id}`;
        a.classList.toggle("is-active", active);
        if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));
}

/* ---------- 10. Janelas (dialog) ---------- */
let lastTrigger = null;

function showDialog(dialog, trigger) {
  lastTrigger = trigger || document.activeElement;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("no-scroll");
  const closeBtn = $(".dialog-close", dialog);
  if (closeBtn) closeBtn.focus();
}

function hideDialog(dialog) {
  if (typeof dialog.close === "function" && dialog.open) dialog.close();
  else dialog.removeAttribute("open");
}

function wireDialog(dialog) {
  if (!dialog) return;
  $$("[data-close]", dialog).forEach((b) => b.addEventListener("click", () => hideDialog(dialog)));
  dialog.addEventListener("click", (event) => { if (event.target === dialog) hideDialog(dialog); });
  dialog.addEventListener("keydown", (event) => trapFocus(dialog, event));
  dialog.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  });
}

/* ---------- 11. Detalhes dos serviços ---------- */
function initServiceDialog() {
  const dialog = $("#info-dialog");
  if (!dialog) return;
  wireDialog(dialog);
  let currentKey = null;

  const open = (key, trigger) => {
    const service = SERVICES[key];
    if (!service) return;
    currentKey = key;
    $("#dialog-badge", dialog).textContent = "Orçamento negociado";
    $("#dialog-title", dialog).textContent = service.title;
    $("#dialog-desc", dialog).textContent = service.desc;
    const list = $("#dialog-list", dialog);
    list.replaceChildren(...service.items.map((t) => el("li", { text: t })));
    $("#dialog-cta", dialog).href = waUrl(`Olá Apex Digital! Quero negociar um orçamento para: ${service.title}.`);
    showDialog(dialog, trigger);
  };

  $$("[data-service-open]").forEach((btn) => {
    btn.addEventListener("click", () => open(btn.dataset.serviceOpen, btn));
  });

  $("#dialog-form", dialog).addEventListener("click", () => {
    const service = SERVICES[currentKey];
    lastTrigger = null;
    hideDialog(dialog);
    if (service) {
      const radio = $$('#quote-form input[name="service"]').find((r) => r.value === service.title);
      if (radio) radio.checked = true;
    }
    const contact = $("#contacto");
    if (contact) contact.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
    const nameInput = $("#client-name");
    if (nameInput) window.setTimeout(() => nameInput.focus({ preventScroll: true }), prefersReducedMotion.matches ? 0 : 600);
  });
}

/* ---------- 12. Formulário de orçamento ---------- */
function initQuoteForm() {
  const form = $("#quote-form");
  if (!form) return;
  const nameInput = $("#client-name", form);
  const detailsInput = $("#project-details", form);

  const setError = (input, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  };

  [[nameInput, "err-name"], [detailsInput, "err-details"]].forEach(([input, id]) => {
    input.addEventListener("input", () => { if (input.value.trim()) setError(input, id, ""); });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const details = detailsInput.value.trim();
    const serviceInput = $('input[name="service"]:checked', form);
    const service = serviceInput ? serviceInput.value : "Outro projecto";

    setError(nameInput, "err-name", name ? "" : "Escreve o teu nome ou o nome da marca.");
    setError(detailsInput, "err-details", details.length >= 5 ? "" : "Conta-nos em poucas palavras o que precisas.");
    if (!name) { nameInput.focus(); return; }
    if (details.length < 5) { detailsInput.focus(); return; }

    const message =
      `Olá Apex Digital! O meu nome/nome da marca é: ${name}.\n` +
      `Serviço: ${service}\n` +
      `Detalhes: ${details}\n` +
      `Gostaria de negociar um orçamento (Moçambique — Maputo / Matola).`;
    openWhatsApp(message);
  });
}

/* ---------- 13. Botão flutuante do WhatsApp ---------- */
function initWhatsAppFloat() {
  const btn = $("#whatsapp-float");
  const contact = $("#contacto");
  if (!btn || !contact || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(([entry]) => btn.classList.toggle("is-hidden", entry.isIntersecting), { threshold: 0.15 });
  io.observe(contact);
}

/* ---------- 14. Portfólio: carrossel + mini galerias ---------- */
function initPortfolio() {
  const count = $("#pf-count");
  if (count) count.textContent = pad2(PROJECTS.length);
  if (!PROJECTS.length) return; // mantém o estado vazio

  $("#pf-empty").hidden = true;
  const live = $("#pf-live");
  live.hidden = false;

  const stage = $("#pf-stage");
  const dots = $("#pf-dots");
  const grid = $("#pf-grid");
  const carousel = $("#pf-carousel");
  const pauseBtn = $("#pf-pause");
  let index = 0;
  let timer = null;
  let userPaused = prefersReducedMotion.matches; // sem rotação automática com movimento reduzido

  PROJECTS.forEach((project, i) => {
    const cover = project.images && project.images[0];
    const meta = [project.service, project.year].filter(Boolean).join(" · ");

    // Slide do carrossel
    const slide = el("div", { className: "pf-slide", role: "group", "aria-roledescription": "slide", "aria-label": `${i + 1} de ${PROJECTS.length}` }, [
      cover ? el("img", { src: cover.src, alt: cover.alt || project.title, loading: i === 0 ? "eager" : "lazy" }) : null,
      el("div", { className: "pf-slide-info" }, [
        el("p", { className: "tag", text: meta || "Projecto" }),
        el("h3", { text: project.title }),
        el("button", { type: "button", className: "btn btn-ghost", "data-project": String(i), text: "Ver projecto ↗" })
      ])
    ]);
    stage.appendChild(slide);

    // Ponto de navegação
    dots.appendChild(el("button", { type: "button", "aria-label": `Ver projecto ${i + 1}: ${project.title}`, "data-go": String(i) }));

    // Cartão da galeria
    const card = el("li", {}, [
      el("button", { type: "button", className: "pf-card", "data-project": String(i) }, [
        el("div", { className: "pf-card-img" }, [cover ? el("img", { src: cover.src, alt: "", loading: "lazy" }) : null]),
        el("div", { className: "pf-card-body" }, [
          el("span", { className: "mono", text: meta }),
          el("h3", { text: project.title }),
          project.client ? el("span", { className: "muted", text: project.client }) : null
        ])
      ])
    ]);
    grid.appendChild(card);
  });

  const slides = $$(".pf-slide", stage);
  const dotButtons = $$("button", dots);

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      const active = n === index;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-hidden", String(!active));
      $$("button", s).forEach((b) => { b.tabIndex = active ? 0 : -1; });
    });
    dotButtons.forEach((d, n) => d.setAttribute("aria-current", String(n === index)));
  };

  const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (userPaused || slides.length < 2) return;
    timer = window.setInterval(() => show(index + 1), CAROUSEL_INTERVAL);
  };
  const updatePauseBtn = () => {
    pauseBtn.textContent = userPaused ? "▶" : "❚❚";
    pauseBtn.setAttribute("aria-label", userPaused ? "Retomar carrossel" : "Pausar carrossel");
  };

  $("#pf-prev").addEventListener("click", () => { show(index - 1); start(); });
  $("#pf-next").addEventListener("click", () => { show(index + 1); start(); });
  dotButtons.forEach((d) => d.addEventListener("click", () => { show(Number(d.dataset.go)); start(); }));
  pauseBtn.addEventListener("click", () => { userPaused = !userPaused; updatePauseBtn(); start(); });
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", (e) => { if (!carousel.contains(e.relatedTarget)) start(); });
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { show(index - 1); }
    if (e.key === "ArrowRight") { show(index + 1); }
  });
  if (slides.length < 2) { pauseBtn.hidden = true; $("#pf-prev").hidden = true; $("#pf-next").hidden = true; }

  show(0);
  updatePauseBtn();
  start();

  initProjectDialog();
}

function initProjectDialog() {
  const dialog = $("#project-dialog");
  if (!dialog) return;
  wireDialog(dialog);
  const img = $("#project-image", dialog);
  const counter = $("#project-counter", dialog);
  const prev = $("#project-prev", dialog);
  const next = $("#project-next", dialog);
  let project = null;
  let imgIndex = 0;

  const render = () => {
    const images = project.images || [];
    const current = images[imgIndex];
    if (current) { img.src = current.src; img.alt = current.alt || project.title; }
    counter.textContent = `${imgIndex + 1} / ${Math.max(images.length, 1)}`;
    const multiple = images.length > 1;
    prev.hidden = !multiple; next.hidden = !multiple;
  };
  const step = (d) => {
    const total = (project.images || []).length;
    if (total < 2) return;
    imgIndex = (imgIndex + d + total) % total;
    render();
  };

  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-project]");
    if (!trigger) return;
    project = PROJECTS[Number(trigger.dataset.project)];
    if (!project) return;
    imgIndex = 0;
    $("#project-title", dialog).textContent = project.title;
    $("#project-meta", dialog).textContent = [project.client, project.service, project.year].filter(Boolean).join(" · ");
    $("#project-desc", dialog).textContent = project.description || "";
    render();
    showDialog(dialog, trigger);
  });
}
