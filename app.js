/**
 * VIA BIKE - LÓGICA DO APLICATIVO (JS PRINCIPAL)
 * 
 * Este arquivo controla a interatividade da página, incluindo:
 * 1. Configurações de placeholders (WhatsApp, redes sociais).
 * 2. Menu mobile responsivo.
 * 3. Efeito de scroll no cabeçalho.
 * 4. Carrossel de feedbacks/entregas.
 * 5. Sanfona (Accordion) para dúvidas frequentes.
 * 6. Motor de busca, filtragem, ordenação e paginação do catálogo.
 * 7. Geração dinâmica dos links de compra do WhatsApp.
 */

// --- 1. CONFIGURAÇÕES GERAIS (PLACEHOLDERS) ---
const CONFIG = {
  // Número do WhatsApp comercial (somente números, com DDI + DDD)
  whatsappPhone: "5553984229226", 
  
  // Versão formatada legível do telefone para exibição na interface
  whatsappPhoneFormatted: "+55 (53) 98422-9226",

  // Mensagem padrão para contatos gerais (Hero, Header e Rodapé)
  defaultContactMessage: "Olá! Gostaria de saber mais sobre as bicicletas da Via Bike.",
  
  // Links de redes sociais
  instagramUrl: "https://www.instagram.com/viabike/",
  facebookUrl: "https://www.facebook.com/viabikecassino/?ref=NONE_xav_ig_profile_page_web#",
  
  // Endereço da loja física
  address: "Avenida Atlântica, 72 - Cassino, Rio Grande - RS, CEP 96209-260"
};

// Inicializar placeholders fixos na interface
document.addEventListener("DOMContentLoaded", () => {
  // Atualizar contatos gerais do WhatsApp
  const whatsappLinks = document.querySelectorAll(".btn-whatsapp-link");
  const defaultTextEncoded = encodeURIComponent(CONFIG.defaultContactMessage);
  whatsappLinks.forEach(link => {
    link.href = `https://wa.me/${CONFIG.whatsappPhone}?text=${defaultTextEncoded}`;
  });

  // Atualizar links do Rodapé
  const footerInsta = document.getElementById("social-instagram");
  const footerFb = document.getElementById("social-facebook");
  if (footerInsta) footerInsta.href = CONFIG.instagramUrl;
  if (footerFb) footerFb.href = CONFIG.facebookUrl;

  // Atualizar dados de endereço e telefone exibidos
  const phoneDisplay = document.getElementById("store-phone-display");
  if (phoneDisplay) phoneDisplay.textContent = CONFIG.whatsappPhoneFormatted;

  const addressDisplay = document.getElementById("store-address");
  if (addressDisplay) {
    addressDisplay.innerHTML = `<strong>Endereço:</strong><br>${CONFIG.address.replace(" - Cassino", "<br>Cassino")}`;
  }

  // Inicializar o ano atual no copyright
  const copyright = document.getElementById("footer-copyright");
  if (copyright) {
    copyright.innerHTML = `&copy; ${new Date().getFullYear()} VIA BIKE. Todos os direitos reservados.`;
  }
});


// --- 2. HEADER SCROLL & MOBILE MENU ---
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("main-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Efeito scrolled no header ao rolar a página
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Toggle do menu mobile hambúrguer
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", !isExpanded);
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Fechar o menu mobile ao clicar em um link
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
});


// --- 3. CARROSSEL DE TESTEMUNHOS (FEEDBACKS) ---
document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("feedback-track");
  const dotsContainer = document.getElementById("carousel-dots");
  const btnPrev = document.getElementById("carousel-prev");
  const btnNext = document.getElementById("carousel-next");
  
  if (!track || !dotsContainer) return;

  const slides = Array.from(track.children);
  const dots = Array.from(dotsContainer.children);
  let currentIndex = 0;

  const updateCarousel = (index) => {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    
    currentIndex = index;

    // Rolar até o slide correto usando scrollLeft
    const targetSlide = slides[currentIndex];
    track.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: 'smooth'
    });

    // Atualizar classe ativa nas bolinhas
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  };

  btnPrev.addEventListener("click", () => {
    updateCarousel(currentIndex - 1);
  });

  btnNext.addEventListener("click", () => {
    updateCarousel(currentIndex + 1);
  });

  dots.forEach(dot => {
    dot.addEventListener("click", (e) => {
      const targetIndex = parseInt(e.target.getAttribute("data-index"));
      updateCarousel(targetIndex);
    });
  });

  // Redimensionamento: reajustar alinhamento caso a tela mude de tamanho
  window.addEventListener("resize", () => {
    track.scrollLeft = slides[currentIndex].offsetLeft;
  });
});


// --- 4. ACCORDION (DÚVIDAS FREQUENTES) ---
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const trigger = item.querySelector(".faq-trigger");

    trigger.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      
      // Fecha todos os outros itens (efeito sanfona tradicional)
      faqItems.forEach(otherItem => {
        otherItem.classList.remove("active");
        otherItem.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      });

      // Abre/fecha o item atual
      if (!isActive) {
        item.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
});


// --- 5. MOTOR DO CATÁLOGO DE PRODUTOS ---

// Configurações internas de limites de paginação por seção
const catalogState = {
  eletrica: {
    limit: 8,
    search: "",
    maxPrice: 20000,
    sort: "destaque"
  },
  convencional: {
    limit: 8,
    search: "",
    maxPrice: 12000,
    sort: "destaque"
  }
};

// Formatação monetária (Real Brasileiro)
const formatCurrency = (value) => {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};

// Geração dinâmica do link do WhatsApp para o produto
const generateWhatsAppProductLink = (bikeName) => {
  const message = `Olá! Tenho interesse na bicicleta ${bikeName}. Ela ainda está disponível?`;
  return `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(message)}`;
};

// Função para renderizar um card de bicicleta
const createProductCardHTML = (product) => {
  const isEletrica = product.categoria === "eletrica";
  const whatsappLink = generateWhatsAppProductLink(product.nome);
  
  // Construir specs
  let specsHTML = "";
  
  // Spec: Autonomia (se elétrica)
  if (isEletrica && product.specs.autonomia_km !== null) {
    specsHTML += `
      <div class="spec-item">
        <svg class="spec-icon" viewBox="0 0 24 24"><rect x="2" y="7" width="16" height="10" rx="2" ry="2"/><line x1="22" y1="11" x2="22" y2="13"/><line x1="6" y1="11" x2="10" y2="11"/><line x1="6" y1="13" x2="12" y2="13"/></svg>
        <span>Autonomia: <strong>${product.specs.autonomia_km}km</strong></span>
      </div>
    `;
  }
  
  // Spec: Marchas
  specsHTML += `
    <div class="spec-item">
      <svg class="spec-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
      <span>Marchas: <strong>${product.specs.velocidades} marchas</strong></span>
    </div>
  `;

  // Spec: Aro
  specsHTML += `
    <div class="spec-item">
      <svg class="spec-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
      <span>Aro: <strong>${product.specs.aro}</strong></span>
    </div>
  `;

  // Spec: Freio
  specsHTML += `
    <div class="spec-item">
      <svg class="spec-icon" viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
      <span>Freio: <strong>${product.specs.freio}</strong></span>
    </div>
  `;

  // Spec: Peso
  specsHTML += `
    <div class="spec-item">
      <svg class="spec-icon" viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      <span>Peso: <strong>${product.specs.peso}</strong></span>
    </div>
  `;

  // Selo de Destaque
  const featuredBadge = product.destaque 
    ? `<div class="product-tag-absolute"><span class="badge-featured">Mais Vendida</span></div>` 
    : "";

  return `
    <article class="product-card" id="bike-card-${product.id}">
      ${featuredBadge}
      <div class="product-image-wrapper">
        <img src="${product.imagem_url}" alt="Bicicleta ${product.nome}" class="product-image" loading="lazy">
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.nome}</h3>
        <div class="product-specs">
          ${specsHTML}
        </div>
        <div class="product-price-wrapper">
          <span class="price-label">Preço</span>
          <span class="price-value">${formatCurrency(product.preco)}</span>
        </div>
        <a href="${whatsappLink}" class="btn btn-primary btn-buy" target="_blank" rel="noopener noreferrer" aria-label="Comprar ${product.nome} via WhatsApp">
          <span>Comprar</span>
          <span class="btn-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </span>
        </a>
      </div>
    </article>
  `;
};

// Motor Principal de Filtragem e Renderização
const renderCatalog = (category) => {
  const state = catalogState[category];
  const gridElement = document.getElementById(`grid-${category}`);
  const loadMoreBtn = document.getElementById(`btn-load-more-${category === 'eletrica' ? 'el' : 'conv'}`);
  
  if (!gridElement) return;

  // 1. Filtrar lista de produtos
  let filteredProducts = products.filter(p => {
    // Filtrar por categoria
    if (p.categoria !== category) return false;
    
    // Filtrar por busca (nome)
    if (state.search.trim() !== "") {
      const searchTerms = state.search.toLowerCase().split(" ");
      const matchesSearch = searchTerms.every(term => p.nome.toLowerCase().includes(term));
      if (!matchesSearch) return false;
    }
    
    // Filtrar por preço máximo
    if (p.preco > state.maxPrice) return false;
    
    return true;
  });

  // 2. Ordenar lista de produtos
  filteredProducts.sort((a, b) => {
    switch (state.sort) {
      case "preco-asc":
        return a.preco - b.preco;
      case "preco-desc":
        return b.preco - a.preco;
      case "destaque":
      default:
        // Coloca em destaque primeiro (true antes de false)
        if (a.destaque && !b.destaque) return -1;
        if (!a.destaque && b.destaque) return 1;
        // Critério de desempate: ID ou ordem alfabética
        return a.preco - b.preco;
    }
  });

  // 3. Aplicar paginação (limitar exibição)
  const totalFilteredCount = filteredProducts.length;
  const paginatedProducts = filteredProducts.slice(0, state.limit);

  // 4. Renderizar no Grid
  if (totalFilteredCount === 0) {
    gridElement.innerHTML = `
      <div class="no-results" id="no-results-${category}">
        Nenhum modelo encontrado para os critérios de busca atuais.<br>
        Tente ajustar os filtros ou busque por outro termo.
      </div>
    `;
    if (loadMoreBtn) loadMoreBtn.style.display = "none";
  } else {
    gridElement.innerHTML = paginatedProducts.map(p => createProductCardHTML(p)).join("");
    
    // 5. Exibir/Ocultar botão "Carregar Mais"
    if (loadMoreBtn) {
      if (totalFilteredCount > state.limit) {
        loadMoreBtn.style.display = "inline-flex";
      } else {
        loadMoreBtn.style.display = "none";
      }
    }
  }
};

// Configurar ouvintes de eventos para filtros
document.addEventListener("DOMContentLoaded", () => {
  // --- SUB-SEÇÃO ELÉTRICA ---
  const searchEl = document.getElementById("search-el");
  const priceEl = document.getElementById("price-el");
  const priceValEl = document.getElementById("price-val-el");
  const sortEl = document.getElementById("sort-el");
  const loadMoreElBtn = document.getElementById("btn-load-more-el");

  if (searchEl && priceEl && priceValEl && sortEl) {
    // Evento de Digitação na Busca
    searchEl.addEventListener("input", (e) => {
      catalogState.eletrica.search = e.target.value;
      catalogState.eletrica.limit = 8; // Resetar limite ao buscar
      renderCatalog("eletrica");
    });

    // Evento do Slider de Preço
    priceEl.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      catalogState.eletrica.maxPrice = val;
      priceValEl.textContent = formatCurrency(val);
      catalogState.eletrica.limit = 8; // Resetar limite ao filtrar
      renderCatalog("eletrica");
    });

    // Evento de Ordenação
    sortEl.addEventListener("change", (e) => {
      catalogState.eletrica.sort = e.target.value;
      renderCatalog("eletrica");
    });

    // Evento do Botão Carregar Mais
    if (loadMoreElBtn) {
      loadMoreElBtn.addEventListener("click", () => {
        catalogState.eletrica.limit += 8;
        renderCatalog("eletrica");
      });
    }
  }

  // --- SUB-SEÇÃO CONVENCIONAL ---
  const searchConv = document.getElementById("search-conv");
  const priceConv = document.getElementById("price-conv");
  const priceValConv = document.getElementById("price-val-conv");
  const sortConv = document.getElementById("sort-conv");
  const loadMoreConvBtn = document.getElementById("btn-load-more-conv");

  if (searchConv && priceConv && priceValConv && sortConv) {
    // Evento de Digitação na Busca
    searchConv.addEventListener("input", (e) => {
      catalogState.convencional.search = e.target.value;
      catalogState.convencional.limit = 8; // Resetar limite ao buscar
      renderCatalog("convencional");
    });

    // Evento do Slider de Preço
    priceConv.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      catalogState.convencional.maxPrice = val;
      priceValConv.textContent = formatCurrency(val);
      catalogState.convencional.limit = 8; // Resetar limite ao filtrar
      renderCatalog("convencional");
    });

    // Evento de Ordenação
    sortConv.addEventListener("change", (e) => {
      catalogState.convencional.sort = e.target.value;
      renderCatalog("convencional");
    });

    // Evento do Botão Carregar Mais
    if (loadMoreConvBtn) {
      loadMoreConvBtn.addEventListener("click", () => {
        catalogState.convencional.limit += 8;
        renderCatalog("convencional");
      });
    }
  }

  // --- RENDERIZAÇÃO INICIAL DO CATÁLOGO ---
  // Formatar valores iniciais dos labels de preço nos sliders
  if (priceEl && priceValEl) {
    priceValEl.textContent = formatCurrency(parseInt(priceEl.value));
  }
  if (priceConv && priceValConv) {
    priceValConv.textContent = formatCurrency(parseInt(priceConv.value));
  }
  
  renderCatalog("eletrica");
  renderCatalog("convencional");
});
