/* ================================================================
   produtos.js — leitura do produtos.csv
   Lê a planilha, valida as linhas e devolve a lista de produtos.
   ================================================================ */
"use strict";

// Divide o CSV em linhas e campos. Aceita ";" (Excel em português) ou ","
// como separador e campos entre aspas (com "" para aspas dentro do texto).
function lerCSV(texto) {
  texto = texto.replace(/^﻿/, "");   // remove o BOM do UTF-8
  const cabecalho = texto.slice(0, texto.search(/\r?\n|$/));
  const sep = (cabecalho.match(/;/g) || []).length >= (cabecalho.match(/,/g) || []).length ? ";" : ",";
  const linhas = [];
  let linha = [], campo = "", aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === sep) { linha.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      linha.push(campo); linhas.push(linha); linha = []; campo = "";
    } else campo += c;
  }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  return linhas;   // linhas em branco ficam, para o aviso apontar a linha certa da planilha
}

// Converte "R$ 4.299,90", "4299,90", "4299.90" ou "4299" em número
function lerPreco(t) {
  t = String(t || "").replace(/[^\d,.-]/g, "");
  if (!t) return null;
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");   // formato brasileiro
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");   // "4.299" = milhar
  const v = parseFloat(t);
  return Number.isFinite(v) && v > 0 ? v : null;
}

// Transforma as linhas do CSV em objetos de produto, validando cada uma
function montarProdutos(linhas) {
  const [cab, ...dados] = linhas;
  const chaves = cab.map((c) => normalizar(c.trim()).replace(/[^a-z]/g, ""));   // "Preço Antigo" → "precoantigo"
  const ids = CATEGORIAS.map((c) => c.id);
  const lista = [];
  dados.forEach((l, n) => {
    const r = {};
    chaves.forEach((k, i) => { r[k] = (l[i] || "").trim(); });
    if (!r.nome) return;
    const preco = lerPreco(r.preco);
    const categoria = normalizar(r.categoria || "");
    if (!ids.includes(categoria) || !preco) {
      console.warn(`${ARQUIVO_PRODUTOS}, linha ${n + 2} ("${r.nome}") ignorada: ${!preco ? "preço inválido" : `categoria "${r.categoria}" não existe (use: ${ids.join(", ")})`}.`);
      return;
    }
    lista.push({
      nome: r.nome,
      categoria,
      armazenamento: r.armazenamento,
      preco,
      precoAntigo: lerPreco(r.precoantigo),
      selo: r.selo,
      vitrine: /^(sim|s|x|1|true)$/i.test(r.vitrine || ""),
      cor: /^#[0-9a-f]{3,8}$/i.test(r.cor || "") ? r.cor : undefined,
      descricao: r.descricao,
      imagem: r.imagem
    });
  });
  return lista;
}

// Baixa o CSV sem cache (preço novo aparece na hora). O Excel em
// português salva "CSV" em Windows-1252; se não for UTF-8 válido, relê assim.
async function carregarProdutos() {
  const resp = await fetch(ARQUIVO_PRODUTOS, { cache: "no-cache" });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const bytes = await resp.arrayBuffer();
  let texto;
  try { texto = new TextDecoder("utf-8", { fatal: true }).decode(bytes); }
  catch { texto = new TextDecoder("windows-1252").decode(bytes); }
  return montarProdutos(lerCSV(texto));
}

// Se o CSV não carregar, a página continua de pé e leva o cliente ao WhatsApp
function mostrarErroProdutos() {
  $("#showcase").style.display = "none";
  $("#resultsInfo").textContent = "";
  $("#empty h3").textContent = "Não foi possível carregar os produtos agora";
  $("#empty p").textContent = "Chame no WhatsApp que a gente te passa os modelos e preços na hora.";
  $("#clearFilters").hidden = true;
  $("#empty").classList.add("is-visible");
}
