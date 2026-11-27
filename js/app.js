/* ================================================================
   app.js — monta a página: vitrine, categorias, grade, filtro e busca
   Depende de config.js, utilitarios.js, ilustracoes.js e produtos.js.
   ================================================================ */
"use strict";

/* ================================================================
   PREENCHE TEXTOS E LINKS A PARTIR DO CONFIG
   ================================================================ */
function aplicarConfig() {
  $$("[data-cfg]").forEach((el) => { el.textContent = CONFIG[el.dataset.cfg] ?? ""; });
  $$("[data-wa]").forEach((el) => { el.href = linkWhats(el.dataset.waMsg || CONFIG.mensagemPadrao); });
  $$("[data-maps]").forEach((el) => { el.href = CONFIG.mapsUrl; });
  $$("[data-instagram]").forEach((el) => { el.href = `https://instagram.com/${CONFIG.instagram.replace("@", "")}`; });
  // Sem link do Facebook no CONFIG, o ícone some
  $$("[data-facebook]").forEach((el) => { if (CONFIG.facebook) el.href = CONFIG.facebook; else el.remove(); });
  $("#year").textContent = new Date().getFullYear();
}

/* ================================================================
   VITRINE DO HERO
   ================================================================ */
function renderVitrine() {
  const p = PRODUTOS.find((x) => x.vitrine) || PRODUTOS[0];
  if (!p) return;
  $("#showcase").innerHTML = `
    <span class="showcase-tag">${escapar(p.selo || "Destaque")}</span>
    <div class="showcase-img">${midia(p)}</div>
    <div class="showcase-body">
      <div>
        <div class="showcase-name">${escapar(p.nome)}</div>
        ${p.armazenamento ? `<div class="showcase-spec">${escapar(p.armazenamento)}</div>` : ""}
        <div class="showcase-price"><span class="x">${CONFIG.parcelas}x<br>de</span><span class="v">${formatarReal(p.preco / CONFIG.parcelas)}</span></div>
        <div class="showcase-inst">ou <b>${formatarReal(p.preco)}</b> à vista</div>
      </div>
      <a class="btn btn-wa" href="${linkWhats(msgProduto(p))}" target="_blank" rel="noopener"><svg><use href="#ic-wa"/></svg>Quero esse</a>
    </div>
    <div class="float-chip chip-a"><span class="ic"><svg><use href="#ic-shield"/></svg></span><span><b>Garantia</b>e nota fiscal</span></div>
    <div class="float-chip chip-b"><span class="ic"><svg><use href="#ic-store"/></svg></span><span><b>Retire hoje</b>na loja física</span></div>`;
}

/* ================================================================
   CATEGORIAS (cards + chips + rodapé)
   ================================================================ */
const estado = { categoria: "todos", busca: "" };

function renderCategorias() {
  $("#catGrid").innerHTML = CATEGORIAS.map((c) => {
    const qtd = PRODUTOS.filter((p) => p.categoria === c.id).length;
    return `
      <button class="cat-card" data-cat="${c.id}" aria-pressed="false">
        <span class="cat-ic"><svg><use href="#${c.icone}"/></svg></span>
        <span>
          <span class="cat-name">${c.nome}</span><br>
          <span class="cat-count">${qtd} ${qtd === 1 ? "produto" : "produtos"}</span>
        </span>
      </button>`;
  }).join("");

  $("#chips").innerHTML = [{ id: "todos", nome: "Todos" }, ...CATEGORIAS]
    .map((c) => `<button class="chip" role="tab" data-chip="${c.id}">${c.nome}</button>`).join("");

  $("#footerCats").innerHTML = CATEGORIAS
    .map((c) => `<li><a href="#produtos" data-filter="${c.id}">${c.nome}</a></li>`).join("");
}

/* ================================================================
   GRADE DE PRODUTOS (com filtro + busca em tempo real)
   ================================================================ */
function renderProdutos() {
  const termo = normalizar(estado.busca.trim());
  const lista = PRODUTOS.filter((p) => {
    const okCat = estado.categoria === "todos" || p.categoria === estado.categoria;
    const okBusca = !termo || normalizar(`${p.nome} ${p.armazenamento || ""} ${nomeCategoria(p.categoria)}`).includes(termo);
    return okCat && okBusca;
  });

  $("#grid").innerHTML = lista.map((p, i) => {
    const desconto = p.precoAntigo && p.precoAntigo > p.preco;
    return `
      <article class="card" style="--i:${i}">
        <div class="card-media">
          ${p.selo ? `<span class="badge ${desconto ? "sale" : ""}">${escapar(p.selo)}</span>` : ""}
          ${midia(p)}
        </div>
        <div class="card-body">
          <span class="card-cat">${nomeCategoria(p.categoria)}</span>
          <h3 class="card-name">${escapar(p.nome)}</h3>
          ${p.armazenamento ? `<span class="card-spec">${escapar(p.armazenamento)}</span>` : ""}
          ${p.descricao ? `<p class="card-desc">${escapar(p.descricao)}</p>` : ""}
          <div class="card-prices">
            ${desconto ? `<div class="old-price">${formatarReal(p.precoAntigo)}</div>` : ""}
            <div class="price">${formatarReal(p.preco)}</div>
            <div class="installment">ou <b>${CONFIG.parcelas}x de ${formatarReal(p.preco / CONFIG.parcelas)}</b></div>
          </div>
          <a class="btn btn-wa" href="${linkWhats(msgProduto(p))}" target="_blank" rel="noopener">
            <svg><use href="#ic-wa"/></svg><span><span class="so-largo">Chamar no </span>WhatsApp</span>
          </a>
        </div>
      </article>`;
  }).join("");

  // Contador + estado vazio
  const total = lista.length;
  $("#resultsInfo").textContent = total
    ? `${total} ${total === 1 ? "produto encontrado" : "produtos encontrados"}${estado.categoria !== "todos" ? ` em ${nomeCategoria(estado.categoria)}` : ""}`
    : "";
  $("#empty").classList.toggle("is-visible", total === 0);

  // Sincroniza visual dos chips e dos cards de categoria
  $$("[data-chip]").forEach((b) => {
    const ativo = b.dataset.chip === estado.categoria;
    b.classList.toggle("is-active", ativo);
    b.setAttribute("aria-selected", ativo);
  });
  $$("[data-cat]").forEach((b) => {
    const ativo = b.dataset.cat === estado.categoria;
    b.classList.toggle("is-active", ativo);
    b.setAttribute("aria-pressed", ativo);
  });
}

function filtrarPor(cat, rolar = false) {
  estado.categoria = cat;
  renderProdutos();
  if (rolar) $("#produtos").scrollIntoView({ behavior: "smooth" });
}

/* ================================================================
   EVENTOS
   ================================================================ */
function ligarEventos() {
  // Cards de categoria: filtram e rolam até os produtos (clicar de novo limpa)
  $("#catGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    filtrarPor(estado.categoria === b.dataset.cat ? "todos" : b.dataset.cat, true);
  });

  // Chips de filtro
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (b) filtrarPor(b.dataset.chip);
  });

  // Links com data-filter (rodapé, banner de promoção)
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-filter]");
    if (!a) return;
    e.preventDefault();
    filtrarPor(a.dataset.filter, true);
  });

  // Busca em tempo real
  $("#search").addEventListener("input", (e) => {
    estado.busca = e.target.value;
    renderProdutos();
  });

  // Limpar filtros
  $("#clearFilters").addEventListener("click", () => {
    estado.busca = "";
    $("#search").value = "";
    filtrarPor("todos");
  });

  // Menu mobile
  const toggle = $("#menuToggle"), nav = $("#nav");
  const abrirMenu = (aberto) => {
    nav.classList.toggle("is-open", aberto);
    toggle.setAttribute("aria-expanded", aberto);
    toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  };
  toggle.addEventListener("click", () => abrirMenu(!nav.classList.contains("is-open")));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => abrirMenu(false)));
  // Fecha ao tocar fora do menu ou apertar Esc
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !e.target.closest("#nav, #menuToggle")) abrirMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { abrirMenu(false); toggle.focus(); }
  });

  // Sombra no header ao rolar
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ================================================================
   ANIMAÇÃO AO ROLAR (IntersectionObserver)
   ================================================================ */
function animarAoRolar() {
  const itens = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    itens.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-visible");
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  itens.forEach((el) => obs.observe(el));
}

/* ================================================================
   INICIALIZAÇÃO
   ================================================================ */
renderCategorias();
aplicarConfig();
ligarEventos();
animarAoRolar();
$("#resultsInfo").textContent = "Carregando produtos…";

carregarProdutos()
  .then((lista) => {
    PRODUTOS = lista;
    renderVitrine();
    renderCategorias();   // de novo, agora com a contagem de produtos
    renderProdutos();
  })
  .catch((erro) => {
    console.error(`Erro ao carregar ${ARQUIVO_PRODUTOS}:`, erro,
      location.protocol === "file:" ? "\nAbrindo o arquivo direto (file://) o navegador bloqueia a leitura do CSV: use um servidor ou hospede o site." : "");
    mostrarErroProdutos();
  });
