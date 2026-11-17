/* ================================================================
   utilitarios.js — funções pequenas usadas pelo resto do site
   Seletores, formatação de preço, busca sem acento e links do WhatsApp.
   ================================================================ */
"use strict";

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

const formatarReal = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Normaliza texto para busca sem acento e sem diferença de maiúsculas
const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Monta o link do WhatsApp com a mensagem pronta
const linkWhats = (msg = CONFIG.mensagemPadrao) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

// Mensagem do botão do produto (inclui o preço atual vindo do produtos.csv)
const msgProduto = (p) =>
  `Olá! Tenho interesse no ${p.nome}${p.armazenamento ? ` (${p.armazenamento})` : ""} que vi no catálogo por ${formatarReal(p.preco)}.`;

const nomeCategoria = (id) => (CATEGORIAS.find((c) => c.id === id) || {}).nome || "";

const escapar = (t = "") => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
