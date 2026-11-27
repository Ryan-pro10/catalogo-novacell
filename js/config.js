/* ================================================================
   config.js — DADOS EDITÁVEIS DA LOJA
   Carregado primeiro: os outros arquivos usam CONFIG e CATEGORIAS.
   ================================================================ */
"use strict";

const CONFIG = {
  nome: "Eletrotelli",
  cidade: "Maringá",                    // TROCAR pela cidade real da loja
  whatsapp: "5544991577941",            // DDI + DDD + número, só dígitos
  telefone: "(44) 99157-7941",          // como aparece na tela
  instagram: "@eletrotelli",            // usuário do Instagram (com @)
  facebook: "",                         // link da página; vazio esconde o ícone
  endereco: "Av. Brasil, 1234 – Centro, Maringá – PR",   // TROCAR pelo endereço real
  horario: "Segunda a sábado",          // TROCAR/completar com o horário real
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Brasil+1234+Maringá+PR",
  cnpj: "CNPJ 00.000.000/0001-00",
  parcelas: 12,                          // número de parcelas exibido nos cards
  mensagemPadrao: "Olá! Vi o catálogo e gostaria de mais informações."
};

/* ================================================================
   CATEGORIAS — "id" é usado no campo "categoria" dos produtos.
   ================================================================ */
const CATEGORIAS = [
  { id: "smartphones",  nome: "Smartphones",          icone: "ic-phone"   },
  { id: "fones",        nome: "Fones",                icone: "ic-earbuds" },
  { id: "smartwatches", nome: "Smartwatches",         icone: "ic-watch"   },
  { id: "carregadores", nome: "Carregadores",         icone: "ic-bolt"    },
  { id: "capinhas",     nome: "Capinhas e Películas", icone: "ic-case"    },
  { id: "eletro",       nome: "Eletrodomésticos",     icone: "ic-fridge"  }
];

/* ================================================================
   PRODUTOS — vêm do arquivo produtos.csv (na mesma pasta do site).
   A loja edita a planilha no Excel/Google Planilhas e salva como CSV;
   não precisa mexer neste código. Colunas (a 1ª linha é o cabeçalho):
   - nome, categoria (id das CATEGORIAS acima) e preco: obrigatórios.
   - armazenamento: texto curto abaixo do nome (ex.: "128 GB").
   - preco / precoAntigo: aceita "4299", "4.299,90" ou "R$ 4.299,90".
     precoAntigo é opcional e mostra o preço riscado.
   - selo: opcional ("Mais vendido", "Oferta", "Lançamento"...).
   - vitrine: "sim" → aparece em destaque no topo da página.
   - cor: tom da ilustração automática (opcional, ex.: "#D8CCFF").
   - descricao: texto do card.
   - imagem: caminho da foto (ex.: "fotos/iphone15.jpg"). Se vazio,
     aparece uma ilustração automática da categoria.
   Linhas sem nome são ignoradas; linhas com categoria ou preço
   inválidos são puladas e avisadas no console do navegador.
   ================================================================ */
const ARQUIVO_PRODUTOS = "produtos.csv";
let PRODUTOS = [];
