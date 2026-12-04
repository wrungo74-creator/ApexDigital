const WHATSAPP_NUMBER = "258843838675";

// Dados dos 3 serviços (usados no retângulo rotativo e no modal de detalhes)
const SERVICES = [
  {
    key: "social",
    num: "01 / 03",
    title: "Gestão de Redes Sociais",
    shortDesc:
      "Planeamento estratégico, criação de conteúdos e gestão consistente para fortalecer a presença da sua marca e atrair clientes nas redes sociais.",
    modalDesc:
      "Acompanhamento contínuo para deixar o perfil da sua marca ativo, organizado e atrativo. Orçamento negociado conforme a frequência e o volume de conteúdos.",
    items: [
      "Planeamento e calendário editorial alinhado ao seu negócio",
      "Criação de peças visuais e textos para redes sociais",
      "Gestão e consistência da presença digital da marca",
      "Orçamento negociado diretamente via WhatsApp (+258 84 383 8675)"
    ],
    selectValue: "Gestão de Redes Sociais"
  },
  {
    key: "video",
    num: "02 / 03",
    title: "Edição de Vídeo & Publicidade Digital",
    shortDesc:
      "Produção e edição de vídeos promocionais, anúncios comerciais, reels e materiais publicitários para destacar os seus produtos e serviços.",
    modalDesc:
      "Vídeos curtos e materiais publicitários feitos para prender a atenção e divulgar ofertas, lançamentos e serviços. Orçamento negociado por peça ou pacote.",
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
    shortDesc:
      "Desenvolvimento e personalização de websites modernos e lojas digitais completas, com integração de catálogos de produtos, sistemas de encomendas, contactos via WhatsApp, pagamentos e entregas.",
    modalDesc:
      "Estrutura digital própria para apresentar a sua marca ou vender online com mais praticidade. Orçamento negociado de acordo com as funcionalidades necessárias.",
    items: [
      "Websites personalizados e lojas digitais responsivas",
      "Catálogo de produtos e fluxo de encomendas via WhatsApp",
      "Integração de contactos, pagamentos e opções de entrega",
      "Orçamento negociado conforme o escopo do projeto"
    ],
    selectValue: "Criação de Sites Personalizados e Lojas Digitais"
  }
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// 1. Tela de abertura (~1.1s)
window.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash-screen");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  setTimeout(() => {
    if (splash) {
      splash.classList.add("is-hidden");
    }
  }, 1100);
});

// 2. Retângulo rotativo a cada 5 segundos
let currentServiceIndex = 0;
const rotatorBody = document.getElementById("rotator-body");
const rotatorNum = document.getElementById("rotator-num");
const rotatorTitle = document.getElementById("rotator-title");
const rotatorDesc = document.getElementById("rotator-desc");
const dots = document.querySelectorAll(".rotator-dots .dot");

function renderRotator(index) {
  const service = SERVICES[index];
  if (!service || !rotatorBody) return;

  rotatorBody.classList.add("is-fading");

  setTimeout(() => {
    rotatorNum.textContent = service.num;
    rotatorTitle.textContent = service.title;
    rotatorDesc.textContent = service.shortDesc;

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === index);
    });

    rotatorBody.classList.remove("is-fading");
  }, 180);
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const idx = Number(dot.dataset.index);
    currentServiceIndex = idx;
    renderRotator(currentServiceIndex);
  });
});

if (rotatorBody) {
  rotatorBody.addEventListener("click", () => {
    const activeService = SERVICES[currentServiceIndex];
    if (activeService) {
      openServiceModal(activeService.key);
    }
  });
}

setInterval(() => {
  currentServiceIndex = (currentServiceIndex + 1) % SERVICES.length;
  renderRotator(currentServiceIndex);
}, 5000);

// 3. Modal de Detalhes do Serviço & Avisos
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
  modalList.innerHTML = "";

  items.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    modalList.appendChild(li);
  });

  modalCta.textContent = ctaText;
  modalCta.onclick = onCtaClick;
  modal.hidden = false;
}

function closeModal() {
  if (modal) {
    modal.hidden = true;
  }
}

function openServiceModal(serviceKey) {
  const service = SERVICES.find((s) => s.key === serviceKey);
  if (!service) return;

  openModal({
    badge: "Orçamento negociado",
    title: service.title,
    desc: service.modalDesc,
    items: service.items,
    ctaText: "Negociar orçamento no WhatsApp",
    onCtaClick: () => {
      const selectEl = document.getElementById("service-select");
      if (selectEl) {
        selectEl.value = service.selectValue;
      }
      const msg = `Olá Apex Digital! Quero negociar um orçamento para: ${service.title}.`;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }
  });
}

function openAcademyNotice(courseName) {
  openModal({
    badge: "Apex Academy • Em breve",
    title: courseName,
    desc: "Este curso da Apex Academy está em preparação (com futura integração à EscalePay) e será lançado em breve.",
    items: [
      "Conteúdo prático focado em aplicação real",
      "Novidades anunciadas em breve pela Apex Digital",
      "Dúvidas ou interesse antecipado podem ser tratados no WhatsApp (+258 84 383 8675)"
    ],
    ctaText: "Falar no WhatsApp (+258 84 383 8675)",
    onCtaClick: () => {
      const msg = `Olá Apex Digital! Tenho interesse no curso "${courseName}" da Apex Academy quando lançar.`;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }
  });
}

function showSocialNotice(event, networkName) {
  event.preventDefault();
  openModal({
    badge: "Redes sociais",
    title: `${networkName} da Apex Digital`,
    desc: `A nossa página oficial no ${networkName} será adicionada numa próxima atualização. Enquanto isso, o atendimento principal funciona direto pelo +258 84 383 8675.`,
    items: [
      "WhatsApp e chamadas diretas: +258 84 383 8675",
      "Pagamentos acordados pelo mesmo número: +258 84 383 8675",
      "Atendimento em Moçambique — Maputo — Matola"
    ],
    ctaText: "Abrir assistência no WhatsApp",
    onCtaClick: () => {
      window.open(
        buildWhatsAppUrl("Olá Apex Digital! Gostaria de falar com a assistência."),
        "_blank",
        "noopener,noreferrer"
      );
    }
  });
}

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// 4. Formulário de orçamento enviando direto para o WhatsApp
const quoteForm = document.getElementById("quote-form");
if (quoteForm) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("client-name").value.trim();
    const service = document.getElementById("service-select").value;
    const details = document.getElementById("project-details").value.trim();

    const text =
      `Olá Apex Digital! Meu nome/marca é: ${name}.\n` +
      `Serviço: ${service}\n` +
      `Detalhes: ${details}\n` +
      `Gostaria de negociar o orçamento (Moçambique — Maputo — Matola).`;

    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  });
}
