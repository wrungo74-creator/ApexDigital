const WHATSAPP_NUMBER = "258843838675";

const SERVICES = [
  {
    key: "social",
    num: "01 / 03",
    title: "Gestão de Redes Sociais",
    shortDesc: "Planeamento estratégico, criação de conteúdos e gestão consistente para fortalecer a presença da sua marca e atrair clientes nas redes sociais.",
    modalDesc: "Acompanhamento contínuo para deixar o perfil da sua marca activo, organizado e atractivo. Orçamento negociado conforme a frequência e o volume de conteúdos.",
    items: [
      "Planeamento e calendário editorial alinhado ao seu negócio",
      "Criação de peças visuais e textos para redes sociais",
      "Gestão e consistência da presença digital da marca",
      "Orçamento negociado directamente via WhatsApp (+258 84 383 8675)"
    ],
    selectValue: "Gestão de Redes Sociais"
  },
  {
    key: "video",
    num: "02 / 03",
    title: "Edição de Vídeo & Publicidade Digital",
    shortDesc: "Produção e edição de vídeos promocionais, anúncios comerciais, reels e materiais publicitários para destacar os seus produtos e serviços.",
    modalDesc: "Vídeos curtos e materiais publicitários feitos para prender a atenção e divulgar ofertas, lançamentos e serviços. Orçamento negociado por peça ou pacote.",
    items: [
      "Edição de vídeos promocionais, reels e anúncios comerciais",
      "Cortes dinâmicos, legendas e ritmo pensado para redes sociais",
      "Materiais publicitários adaptados para campanhas digitais",
      "Orçamento negociado conforme o tipo e quantidade de vídeos"
    ],
    selectValue: "Edição de Vídeo & Publicidade Digital"
  },
  {
    key: "web",
    num: "03 / 03",
    title: "Criação de Sites Personalizados e Lojas Digitais",
    shortDesc: "Desenvolvimento e personalização de websites modernos e lojas digitais com catálogos, encomendas e contactos integrados.",
    modalDesc: "Estrutura digital própria para apresentar a sua marca ou vender online com mais praticidade. Orçamento negociado de acordo com as funcionalidades necessárias.",
    items: [
      "Websites personalizados e lojas digitais responsivas",
      "Catálogo de produtos e fluxo de encomendas via WhatsApp",
      "Integração de contactos, pagamentos e opções de entrega",
      "Orçamento negociado conforme o escopo do projecto"
    ],
    selectValue: "Criação de Sites Personalizados e Lojas Digitais"
  }
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash-screen");
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  window.setTimeout(() => {
    if (splash) splash.classList.add("is-hidden");
  }, 1100);

  initialiseRotator();
  initialiseMobileMenu();
  initialiseModal();
  initialiseQuoteForm();
});

function initialiseMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "✕" : "☰";
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
    toggle.setAttribute("aria-label", "Abrir menu");
  }));
}

let currentServiceIndex = 0;
let rotatorTimer = null;

function initialiseRotator() {
  const rotatorBody = document.getElementById("rotator-body");
  const dots = document.querySelectorAll(".rotator-dots .dot");
  if (!rotatorBody) return;

  const renderRotator = (index) => {
    const service = SERVICES[index];
    if (!service) return;
    rotatorBody.classList.add("is-fading");

    window.setTimeout(() => {
      const num = document.getElementById("rotator-num");
      const title = document.getElementById("rotator-title");
      const desc = document.getElementById("rotator-desc");
      if (num) num.textContent = service.num;
      if (title) title.textContent = service.title;
      if (desc) desc.textContent = service.shortDesc;
      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === index);
        dot.setAttribute("aria-selected", idx === index ? "true" : "false");
      });
      rotatorBody.classList.remove("is-fading");
    }, 160);
  };

  const selectService = (index) => {
    currentServiceIndex = (index + SERVICES.length) % SERVICES.length;
    renderRotator(currentServiceIndex);
    if (rotatorTimer) window.clearInterval(rotatorTimer);
    rotatorTimer = window.setInterval(() => {
      currentServiceIndex = (currentServiceIndex + 1) % SERVICES.length;
      renderRotator(currentServiceIndex);
    }, 5000);
  };

  dots.forEach((dot) => {
    dot.addEventListener("click", () => selectService(Number(dot.dataset.index)));
  });

  rotatorBody.addEventListener("click", () => openServiceModal(SERVICES[currentServiceIndex].key));
  rotatorBody.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openServiceModal(SERVICES[currentServiceIndex].key);
    }
  });

  rotatorTimer = window.setInterval(() => {
    currentServiceIndex = (currentServiceIndex + 1) % SERVICES.length;
    renderRotator(currentServiceIndex);
  }, 5000);
}

const modal = document.getElementById("info-modal");
const modalClose = document.getElementById("modal-close");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalList = document.getElementById("modal-list");
const modalCta = document.getElementById("modal-cta");

function openModal({ badge, title, desc, items, ctaText, onCtaClick }) {
  if (!modal) return;
  modalBadge.textContent = badge;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modalList.replaceChildren();

  items.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    modalList.appendChild(li);
  });

  modalCta.textContent = ctaText;
  modalCta.onclick = onCtaClick;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose?.focus();
}

function closeModal() {
  if (modal) modal.hidden = true;
  document.body.style.overflow = "";
}

function openServiceModal(serviceKey) {
  const service = SERVICES.find((item) => item.key === serviceKey);
  if (!service) return;

  openModal({
    badge: "ORÇAMENTO NEGOCIADO",
    title: service.title,
    desc: service.modalDesc,
    items: service.items,
    ctaText: "Negociar orçamento no WhatsApp",
    onCtaClick: () => {
      const selectEl = document.getElementById("service-select");
      if (selectEl) selectEl.value = service.selectValue;
      const message = `Olá Apex Digital! Quero negociar um orçamento para: ${service.title}.`;
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    }
  });
}

function openAcademyNotice(courseName) {
  openModal({
    badge: "APEX ACADEMY · EM BREVE",
    title: courseName,
    desc: "Este curso da Apex Academy está em preparação, com futura integração à EscalePay, e será anunciado quando estiver disponível.",
    items: [
      "Conteúdo prático focado em aplicação real",
      "Novidades anunciadas pelos canais oficiais da Apex Digital",
      "Dúvidas ou interesse antecipado podem ser tratados pelo WhatsApp"
    ],
    ctaText: "Falar no WhatsApp",
    onCtaClick: () => {
      window.open(buildWhatsAppUrl(`Olá Apex Digital! Tenho interesse no curso "${courseName}" da Apex Academy.`), "_blank", "noopener,noreferrer");
    }
  });
}

function showSocialNotice(event, networkName) {
  event.preventDefault();
  openModal({
    badge: "REDES SOCIAIS",
    title: `${networkName} da Apex Digital`,
    desc: `A página oficial no ${networkName} será adicionada numa próxima actualização. Por enquanto, o atendimento principal funciona pelo WhatsApp.`,
    items: [
      "WhatsApp e chamadas: +258 84 383 8675",
      "Atendimento em Moçambique — Maputo — Matola",
      "Os canais oficiais serão divulgados quando estiverem activos"
    ],
    ctaText: "Abrir WhatsApp",
    onCtaClick: () => {
      window.open(buildWhatsAppUrl("Olá Apex Digital! Gostaria de falar com a assistência."), "_blank", "noopener,noreferrer");
    }
  });
}

modalClose?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) closeModal();
});

function initialiseQuoteForm() {
  const quoteForm = document.getElementById("quote-form");
  if (!quoteForm) return;

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("client-name").value.trim();
    const service = document.getElementById("service-select").value;
    const details = document.getElementById("project-details").value.trim();

    if (!name || !details) return;

    const message =
      `Olá Apex Digital! O meu nome/nome da marca é: ${name}.\n` +
      `Serviço: ${service}\n` +
      `Detalhes: ${details}\n` +
      `Gostaria de negociar um orçamento (Moçambique — Maputo — Matola).`;

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  });
}
