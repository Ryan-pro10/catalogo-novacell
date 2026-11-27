/* ================================================================
   ilustracoes.js — desenho automático (SVG) para produto sem foto
   Cada categoria tem um desenho; a cor vem da coluna "cor" do CSV.
   ================================================================ */
"use strict";

let svgId = 0;
function ilustracao(categoria, cor = "#CFEAA8") {
  const id = "g" + (++svgId);
  const grad = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${cor}"/><stop offset="1" stop-color="#8CC63F" stop-opacity=".55"/></linearGradient></defs>`;
  const desenhos = {
    smartphones: `
      <rect x="60" y="18" width="80" height="164" rx="18" fill="#2E342D"/>
      <rect x="65" y="23" width="70" height="154" rx="14" fill="url(#${id})"/>
      <rect x="88" y="30" width="24" height="7" rx="3.5" fill="#2E342D"/>
      <rect x="140" y="56" width="3" height="22" rx="1.5" fill="#2E342D"/>
      <circle cx="100" cy="112" r="20" fill="#fff" opacity=".25"/>`,
    fones: `
      <path d="M48 118v-16a52 52 0 0 1 104 0v16" fill="none" stroke="#2E342D" stroke-width="10" stroke-linecap="round"/>
      <rect x="34" y="106" width="34" height="58" rx="15" fill="url(#${id})" stroke="#2E342D" stroke-width="4"/>
      <rect x="132" y="106" width="34" height="58" rx="15" fill="url(#${id})" stroke="#2E342D" stroke-width="4"/>`,
    smartwatches: `
      <rect x="76" y="16" width="48" height="52" rx="10" fill="#3A4138"/>
      <rect x="76" y="132" width="48" height="52" rx="10" fill="#3A4138"/>
      <rect x="60" y="54" width="80" height="92" rx="24" fill="#2E342D"/>
      <rect x="68" y="62" width="64" height="76" rx="18" fill="url(#${id})"/>
      <rect x="140" y="86" width="6" height="18" rx="3" fill="#2E342D"/>
      <text x="100" y="106" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="600" font-size="18" fill="#fff">10:09</text>`,
    carregadores: `
      <path d="M100 124c0 26-40 22-38 52" fill="none" stroke="url(#${id})" stroke-width="8" stroke-linecap="round"/>
      <rect x="84" y="20" width="8" height="22" rx="2" fill="#C8CEC4"/>
      <rect x="108" y="20" width="8" height="22" rx="2" fill="#C8CEC4"/>
      <rect x="62" y="38" width="76" height="88" rx="16" fill="#fff" stroke="#9BA498" stroke-width="3"/>
      <path d="M104 58 88 84h12l-4 22 16-28h-12l4-20z" fill="url(#${id})"/>`,
    eletro: `
      <rect x="56" y="16" width="88" height="168" rx="12" fill="url(#${id})"/>
      <path d="M56 112h88M100 16v96" stroke="#fff" stroke-width="3" opacity=".7"/>
      <rect x="90" y="40" width="5" height="44" rx="2.5" fill="#fff"/><rect x="105" y="40" width="5" height="44" rx="2.5" fill="#fff"/>
      <rect x="80" y="124" width="40" height="5" rx="2.5" fill="#fff"/>`,
    capinhas: `
      <rect x="84" y="30" width="72" height="148" rx="16" fill="#fff" stroke="#9BA498" stroke-width="3" opacity=".9"/>
      <rect x="48" y="22" width="78" height="156" rx="20" fill="url(#${id})"/>
      <rect x="58" y="32" width="32" height="36" rx="10" fill="#2E342D" opacity=".85"/>
      <circle cx="68" cy="43" r="5" fill="#5A6357"/><circle cx="80" cy="57" r="5" fill="#5A6357"/>`
  };
  return `<svg viewBox="0 0 200 200" role="img" aria-hidden="true">${grad}${desenhos[categoria] || desenhos.smartphones}</svg>`;
}

// Retorna a foto do produto ou a ilustração automática
function midia(p) {
  return p.imagem
    ? `<img src="${escapar(p.imagem)}" alt="${escapar(p.nome)}" loading="lazy">`
    : ilustracao(p.categoria, p.cor);
}
